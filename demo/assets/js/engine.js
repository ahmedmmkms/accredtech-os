/* AccredTech OS demo — deterministic Scoring & Decision Engine.
 * Executes any Pack's item strategy, aggregation and ordered decision rules.
 * No framework-specific branches outside the strategy switch (PRD §8.2, agent architecture §2). */
window.AT = window.AT || {};
(function (AT) {
  'use strict';

  const LEVEL_RANK = { not_met: 0, partial: 1, met: 2 };
  const RANK_LEVEL = ['not_met', 'partial', 'met'];

  function maturityPct(pack, lvl) {
    const m = pack.maturity.find(function (x) { return x.level === lvl; });
    return m ? m.pct : 0;
  }
  function pctLevel(p) { return p >= 75 ? 'met' : p >= 50 ? 'partial' : 'not_met'; }
  function bandPctLevel(p) { return p >= 80 ? 'met' : p >= 50 ? 'partial' : 'not_met'; }

  function scoreLeaf(pack, leaf, ov) {
    const o = Object.assign({}, leaf, ov || {});
    if (o.na) return { level: 'na', pct: null, points: null, na: true };
    switch (pack.strategy) {
      case 'ratio_threshold': {
        const b = pack.bands.find(function (x) { return o.ratio >= x.min; });
        return { level: b.level, points: b.points, pct: b.points / 2 * 100, ratio: o.ratio };
      }
      case 'judgement': {
        const pts = LEVEL_RANK[o.level];
        return { level: o.level, points: pts, pct: pts / 2 * 100 };
      }
      case 'rubric': {
        const p = (maturityPct(pack, o.cap) + maturityPct(pack, o.res)) / 2;
        return { level: pctLevel(p), pct: p, cap: o.cap, res: o.res };
      }
    }
    throw new Error('Unknown strategy ' + pack.strategy);
  }

  /** The "fix" a what-if applies to one scorable node. */
  function improve(pack, leaf, current) {
    switch (pack.strategy) {
      case 'ratio_threshold': return { ratio: 0.86 };
      case 'judgement': return { level: 'met' };
      case 'rubric': {
        const c = current || leaf;
        return { cap: Math.min(5, (c.cap || leaf.cap) + 1), res: Math.min(5, (c.res || leaf.res) + 1) };
      }
    }
  }

  function mean(a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; }

  function evaluate(pack, scopeIdx, overrides) {
    overrides = overrides || {};
    const scope = pack.scopes[scopeIdx || 0];
    const nodes = {};
    const leaves = [];

    function walk(node, depth, parent) {
      const rec = { node: node, depth: depth, parent: parent ? parent.code : null, code: node.code };
      nodes[node.code] = rec;
      if (!node.children) {
        const s = scoreLeaf(pack, node, overrides[node.code]);
        Object.assign(rec, s, { leaf: true, overridden: !!overrides[node.code] });
        leaves.push(rec);
        return rec;
      }
      const kids = node.children.map(function (k) { return walk(k, depth + 1, node); });
      const scored = kids.filter(function (k) { return !k.na && k.pct !== null; });
      if (!scored.length) { Object.assign(rec, { na: true, level: 'na', pct: null }); return rec; }
      rec.pct = mean(scored.map(function (k) { return k.pct; }));
      if (pack.strategy === 'judgement') {
        // assist: worst_of(indicators) unless all others met (panel can edit)
        const nm = scored.filter(function (k) { return k.level === 'not_met'; }).length;
        const pm = scored.filter(function (k) { return k.level === 'partial'; }).length;
        rec.level = nm === 0 && pm === 0 ? 'met' : nm === 0 ? 'partial' : (nm === 1 && pm === 0 ? 'partial' : 'not_met');
      } else if (pack.strategy === 'rubric') {
        rec.level = pctLevel(rec.pct);
      } else {
        rec.level = bandPctLevel(rec.pct);
      }
      rec.counts = { met: 0, partial: 0, not_met: 0, na: 0 };
      kids.forEach(function (k) { rec.counts[k.level] = (rec.counts[k.level] || 0) + 1; });
      return rec;
    }

    const groups = scope.tree.map(function (g) { return walk(g, 0, null); });
    const scoredGroups = groups.filter(function (g) { return !g.na; });
    let overall;
    if (pack.strategy === 'rubric') {
      const tw = scoredGroups.reduce(function (s, g) { return s + g.node.weight; }, 0);
      overall = scoredGroups.reduce(function (s, g) { return s + g.pct * g.node.weight; }, 0) / tw;
    } else {
      overall = mean(scoredGroups.map(function (g) { return g.pct; }));
    }

    let minG = scoredGroups[0];
    scoredGroups.forEach(function (g) { if (g.pct < minG.pct) minG = g; });

    const gsrLeaves = leaves.filter(function (l) { return l.node.tags && l.node.tags.indexOf('gsr') >= 0; });
    const stdDepth = pack.strategy === 'ratio_threshold' ? 1 : 0;
    const stds = Object.keys(nodes).map(function (k) { return nodes[k]; }).filter(function (n) { return n.depth === stdDepth && !n.leaf && !n.na; });

    const ctx = {
      overall: overall,
      minGroup: minG.pct, minGroupCode: minG.code,
      gsrNotMet: gsrLeaves.filter(function (l) { return l.level === 'not_met'; }).length,
      gsrTotal: gsrLeaves.length,
      standardsNotMet: stds.filter(function (n) { return n.level === 'not_met'; }).length,
      standardsPartial: stds.filter(function (n) { return n.level === 'partial'; }).length,
      standardsTotal: stds.length,
      maxStdNotMetInGroup: Math.max.apply(null, groups.map(function (g) {
        if (stdDepth === 0) return g.level === 'not_met' ? 1 : 0;
        return (g.node.children || []).filter(function (c) { return nodes[c.code] && nodes[c.code].level === 'not_met'; }).length;
      }))
    };

    const decision = decide(pack, ctx);
    const res = { pack: pack, scope: scope, scopeIdx: scopeIdx || 0, nodes: nodes, leaves: leaves, groups: groups, overall: overall, ctx: ctx, decision: decision, stds: stds, gsrLeaves: gsrLeaves };
    res.binding = binding(res);
    res.stats = {
      met: leaves.filter(function (l) { return l.level === 'met'; }).length,
      partial: leaves.filter(function (l) { return l.level === 'partial'; }).length,
      not_met: leaves.filter(function (l) { return l.level === 'not_met'; }).length,
      na: leaves.filter(function (l) { return l.na; }).length,
      total: leaves.length
    };
    return res;
  }

  function decide(pack, ctx) {
    const trace = [];
    let fired = null;
    pack.rules.forEach(function (r) {
      if (fired) { trace.push({ rule: r, state: 'skipped' }); return; }
      const ok = !!r.when(ctx);
      trace.push({ rule: r, state: ok ? 'fired' : 'no', values: r.values(ctx) });
      if (ok) fired = r;
    });
    const outcome = pack.outcomes[fired.outcome];
    return { rule: fired, outcomeId: fired.outcome, outcome: outcome, rank: outcome.rank, trace: trace };
  }

  function binding(res) {
    const pack = res.pack, ctx = res.ctx, out = [];
    // Texts are bilingual { en, ar }; the UI picks the active language.
    if (res.decision.rule.hardStop) {
      res.gsrLeaves.filter(function (l) { return l.level === 'not_met'; }).forEach(function (l) {
        const p = Math.round(l.ratio * 100), id = l.node.gsrId || 'GSR';
        out.push({ severity: 'crit', code: l.code, text: { en: id + ' at ' + l.code + ' is Not met (' + p + '% compliance): rejection hard stop', ar: id + ' في ' + l.code + ' غير مستوفى (التزام ' + p + '%): رفض قاطع' } });
      });
    }
    if (pack.strategy === 'ratio_threshold') {
      res.groups.filter(function (g) { return !g.na && g.pct < pack.groupThreshold; }).sort(function (a, b) { return a.pct - b.pct; }).forEach(function (g) {
        const p = g.pct.toFixed(0);
        out.push({ severity: 'serious', code: g.code, text: { en: 'Chapter ' + g.code + ' at ' + p + '% (tier 1 needs every chapter at ' + pack.groupThreshold + '% or more)', ar: 'الفصل ' + g.code + ' عند ' + p + '% (المستوى الأول يتطلب ' + pack.groupThreshold + '% على الأقل لكل فصل)' } });
      });
      if (ctx.overall < pack.overallThreshold) out.push({ severity: 'warn', code: null, text: { en: 'Overall ' + ctx.overall.toFixed(1) + '% against the ' + pack.overallThreshold + '% needed for full accreditation', ar: 'الإجمالي ' + ctx.overall.toFixed(1) + '% مقابل ' + pack.overallThreshold + '% مطلوبة للاعتماد الكامل' } });
    } else if (pack.strategy === 'judgement') {
      res.stds.filter(function (s) { return s.level === 'not_met'; }).forEach(function (s) {
        out.push({ severity: 'crit', code: s.code, text: { en: 'Standard ' + s.code + ' “' + s.node.title.en + '” judged Not met', ar: 'المعيار ' + s.code + ' «' + s.node.title.ar + '» غير مستوفى' } });
      });
      if (ctx.standardsPartial > 2) out.push({ severity: 'warn', code: null, text: { en: ctx.standardsPartial + ' standards partly met (the readiness rule allows 2)', ar: ctx.standardsPartial + ' معايير مستوفاة جزئياً (قاعدة الجاهزية تسمح بمعيارين)' } });
    } else {
      const target = res.decision.outcomeId === 'participant' ? 65 : 74, gap = (target - ctx.overall).toFixed(1);
      if (res.decision.outcomeId !== 'winner') out.push({ severity: 'warn', code: null, text: { en: 'Overall ' + ctx.overall.toFixed(1) + '%, ' + gap + ' points short of the ' + (target === 65 ? 'Distinguished band' : 'winner benchmark'), ar: 'الإجمالي ' + ctx.overall.toFixed(1) + '%، وينقصه ' + gap + ' نقطة لبلوغ ' + (target === 65 ? 'فئة التميز' : 'مستوى الفائز') } });
      res.groups.slice().sort(function (a, b) { return a.pct - b.pct; }).slice(0, 1).forEach(function (g) {
        out.push({ severity: 'serious', code: g.code, text: { en: 'Weakest pillar: ' + g.code + ' ' + g.node.title.en + ' at ' + g.pct.toFixed(0) + '% (pillar weight ' + g.node.weight + '%)', ar: 'المحور الأضعف: ' + g.code + ' ' + g.node.title.ar + ' عند ' + g.pct.toFixed(0) + '% (وزن المحور ' + g.node.weight + '%)' } });
      });
    }
    return out;
  }

  /** Greedy what-if planner: smallest set of item fixes that reaches the best outcome. */
  function plan(pack, scopeIdx, baseOv, maxSteps) {
    let ov = Object.assign({}, baseOv || {});
    const steps = [];
    const bestRank = Math.max.apply(null, Object.keys(pack.outcomes).map(function (k) { return pack.outcomes[k].rank; }));
    function score(r) { return r.decision.rank * 1000 - r.ctx.gsrNotMet * 120 - r.ctx.standardsNotMet * 15 + r.ctx.minGroup * 0.6 + r.overall; }
    for (let i = 0; i < (maxSteps || 20); i++) {
      const cur = evaluate(pack, scopeIdx, ov);
      if (cur.decision.rank >= bestRank) break;
      let best = null;
      cur.leaves.forEach(function (l) {
        if (l.na || l.level === 'met' && pack.strategy !== 'rubric') return;
        if (pack.strategy === 'rubric' && l.cap >= 5 && l.res >= 5) return;
        const fix = improve(pack, l.node, l);
        const trial = Object.assign({}, ov); trial[l.code] = fix;
        const r = evaluate(pack, scopeIdx, trial);
        const s = score(r);
        if (!best || s > best.s) best = { s: s, code: l.code, fix: fix, r: r, from: l };
      });
      if (!best) break;
      ov[best.code] = best.fix;
      steps.push({ code: best.code, from: best.from, after: best.r });
    }
    return { overrides: ov, steps: steps, result: evaluate(pack, scopeIdx, ov) };
  }

  /** Readiness forecast: least-squares trend on recent weekly snapshots, widening band. */
  function forecast(history, current, startISO, visitISO, todayISO) {
    const h = history.slice(0, -1).concat([current]);
    const n = 6, pts = h.slice(-n);
    const xs = pts.map(function (_, i) { return i; });
    const mx = mean(xs), my = mean(pts);
    let num = 0, den = 0;
    xs.forEach(function (x, i) { num += (x - mx) * (pts[i] - my); den += (x - mx) * (x - mx); });
    const slope = den ? num / den : 0;
    const damp = 0.86; // closure velocity decays weekly as the easy gaps close
    const today = new Date(todayISO), visit = new Date(visitISO);
    const weeks = Math.max(1, Math.round((visit - today) / (7 * 864e5)));
    const proj = [];
    let v = current, s = slope;
    for (let w = 1; w <= weeks; w++) { s *= damp; v = Math.min(100, v + s * (1 - v / 110)); proj.push({ w: w, v: v, lo: Math.max(0, v - (1.5 + 0.38 * w)), hi: Math.min(100, v + (1.2 + 0.3 * w)) }); }
    return { history: h, slope: slope, weeks: weeks, proj: proj, atVisit: proj[proj.length - 1] };
  }

  function runTests(pack) {
    return pack.tests.map(function (t) {
      const ctx = Object.assign({ overall: 0, minGroup: 0, gsrNotMet: 0, standardsNotMet: 0, standardsPartial: 0, maxStdNotMetInGroup: 0, minGroupCode: '—' }, t.given);
      const d = decide(pack, ctx);
      return { name: t.name, given: t.given, expect: t.expect, got: d.outcomeId, pass: d.outcomeId === t.expect, rule: d.rule.id };
    });
  }

  function findNode(pack, code) {
    for (let s = 0; s < pack.scopes.length; s++) {
      const stack = pack.scopes[s].tree.slice();
      while (stack.length) {
        const n = stack.shift();
        if (n.code === code) return { node: n, scopeIdx: s };
        if (n.children) stack.push.apply(stack, n.children);
      }
    }
    return null;
  }

  AT.engine = { evaluate: evaluate, decide: decide, plan: plan, improve: improve, forecast: forecast, runTests: runTests, findNode: findNode, scoreLeaf: scoreLeaf };
})(window.AT);
