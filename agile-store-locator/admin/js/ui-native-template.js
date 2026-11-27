(function (root) {
  'use strict';
  // Parse both HTML and JsRender blocks. Never send template source through
  // innerHTML: the browser would repair conditional tags and list markup.
  function parse(source) {
    var tree = {open: '', close: '', children: []}, stack = [tree];
    // Quoted attributes may contain template expressions and > characters.
    var tokens = source.match(/<!--[\s\S]*?-->|\{\{[\s\S]*?\}\}|<(?:[^>"']|"[^"]*"|'[^']*')+>|[^<{]+|[<{]/g) || [];
    tokens.forEach(function (token) {
      var parent = stack[stack.length - 1], node;
      if (/^\{\{\/(if|for)\}\}$/.test(token) || /^<\//.test(token)) {
        if (stack.length === 1) throw new Error('Unbalanced template');
        var closing = stack.pop(), expected = token.match(/^<\/([\w-]+)/);
        if (expected && closing.open.toLowerCase().indexOf('<' + expected[1].toLowerCase()) !== 0) throw new Error('Mismatched HTML block');
        if (!expected && closing.open.indexOf('{{' + token.slice(3, -2) + ' ') !== 0) throw new Error('Mismatched template condition');
        closing.close = token;
      } else if (/^\{\{(?:if|for)\s/.test(token) || (/^<[a-z]/i.test(token) && !/^<(?:img|br|hr|input|meta|link|source|wbr)\b/i.test(token) && !/\/>$/.test(token))) {
        node = {open: token, close: '', children: [], parent: parent}; parent.children.push(node); stack.push(node);
      } else parent.children.push({open: token, close: '', children: [], parent: parent});
    });
    if (stack.length !== 1) throw new Error('Unclosed template block');
    return tree;
  }
  function print(node) {return node.open + node.children.map(print).join('') + node.close;}
  function find(node, test) {
    if (test(node)) return node;
    for (var i = 0; i < node.children.length; i++) {var result = find(node.children[i], test); if (result) return result;}
    return null;
  }
  // An HTML comment is one token holding commented-out markup; its classes and
  // links must never be mistaken for a live field.
  function isComment(node) {return /^<!--/.test(node.open);}
  function isTag(node) {return /^<[a-z]/i.test(node.open);}
  function hasClass(node, name) {if (isComment(node)) return false; var match = node.open.match(/\bclass="([^"]*)"/); return !!match && (' ' + match[1] + ' ').indexOf(' ' + name + ' ') >= 0;}
  function byClass(tree, name) {return find(tree, function (node) {return hasClass(node, name);});}
  function remove(node) {if (node && node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1);}
  function wrapIf(node) {return node.parent && /^\{\{if /.test(node.parent.open) ? node.parent : node;}
  // An {{if}}/{{for}} wrapping only whitespace plus one element (the common case
  // for a conditionally-rendered field) still "is" that element for layout
  // purposes; the tokenizer keeps the surrounding indentation as separate
  // whitespace-only text children, so a plain children.length === 1 check misses it.
  function soleElementChild(node) {
    var real = node.children.filter(function (child) {return child.open.trim() !== '';});
    return real.length === 1 ? real[0] : null;
  }
  function isLiUnit(node) {
    if (/^<li\b/.test(node.open)) return true;
    if (!/^\{\{(?:if|for) /.test(node.open)) return false;
    var only = soleElementChild(node);
    return !!only && /^<li\b/.test(only.open);
  }
  function escape(value) {return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/{/g, '&#123;').replace(/}/g, '&#125;');}
  // Which field types this template's own markup actually has an element
  // for, in document order — the same detection insertionIndex uses to place
  // a field, reused to decide which types are even addable in the first place.
  function detectOrder(source, part) {
    var tree = parse(source), order = [];
    var classes = part === 'list' ? {title:'sl-addr-list-title',address:'sl-addr',email:'sl-email',phone:'sl-phone',image:'sl-logo-cont',status:'sl-store-status',hours:'sl-hours',categories:'sl-categories',description:'sl-desc',distance:'sl-miles',directions:'s-direction',website:'s-visit-website'} : {address:'sl-tag',image:'img_box',distance:'icon-location-1',hours:'txt-hours',description:'short-desc',categories:'sl-cat-tag'};
    (function walk(node) {
      Object.keys(classes).forEach(function (key) {if (hasClass(node,classes[key]) && order.indexOf(key) < 0) order.push(key);});
      if (node.open === '{{:social_icons}}') order.push('social');
      // Template List prints rating stars natively, as a bare {{stars}} tag.
      if (part === 'list' && node.open === '{{stars rating}}' && order.indexOf('rating') < 0) order.push('rating');
      if (part === 'infobox') {
        if (/^<h3\b/.test(node.open)) order.push('title');
        if (!isComment(node) && node.open.indexOf('href="mailto:') >= 0) order.push('email');
        if (!isComment(node) && node.open.indexOf('href="tel:') >= 0) order.push('phone');
        if (hasClass(node,'asl-buttons')) order.push('directions','zoom','website');
      }
      node.children.forEach(walk);
    })(tree);
    return order;
  }
  function supportedFields(source, part) {
    // Custom Text and Custom Button are always addable — compile() creates
    // their element fresh rather than needing one already in the markup.
    return detectOrder(source, part).concat(['text', 'custom']);
  }
  function insertionIndex(source, fields, type, part) {
    var order = detectOrder(source, part);
    // New content belongs before actions; a custom button follows native
    // CTAs. Custom Text defaults right after the address list instead
    // (reads as part of the content, not buried at the very end).
    if (order.indexOf(type) < 0) {
      if (type === 'custom') {
        // Join the existing Directions/Zoom/Website Actions (CTA) group —
        // appending at fields.length instead lands past whatever content
        // (e.g. Distance) already sits after that group, splitting the
        // Structure panel into two separate "Actions (CTA)" blocks.
        var lastAction = -1;
        fields.forEach(function (f, i) {if (/^(directions|zoom|website|custom)$/.test(f.type)) lastAction = i;});
        return lastAction >= 0 ? lastAction + 1 : fields.length;
      }
      if (type === 'text') {
        var groups = liGroups(source, part), lastGrouped = -1;
        fields.forEach(function (f, i) {if (groups && groups[f.type] !== undefined) lastGrouped = i;});
        if (lastGrouped >= 0) return lastGrouped + 1;
      }
      // Skip action-type fields that are really members of an li-group (e.g.
      // Template 3's Website link inside the address list) — landing before
      // one of those splits that list in two.
      var lists = liGroups(source, part);
      var action = fields.findIndex(function (f) {return /^(directions|zoom|website|custom)$/.test(f.type) && !(lists && lists[f.type] !== undefined);});
      return action < 0 ? fields.length : action;
    }
    var rank = order.indexOf(type);
    var ctaLists = liGroups(source, part);
    var isCta = function (t) {return /^(directions|zoom|website|custom)$/.test(t) && !(ctaLists && ctaLists[t] !== undefined);};
    // A native button re-added after being removed rejoins the buttons group,
    // in the template's own order among them (Custom Button stays last),
    // instead of landing beside whatever content sits before it in the markup.
    if (isCta(type)) {
      var ctaRank = function (t) {return t === 'custom' ? Infinity : order.indexOf(t);};
      var ctas = [];
      fields.forEach(function (f, i) {if (isCta(f.type)) ctas.push(i);});
      for (var k = 0; k < ctas.length; k++) {if (ctaRank(fields[ctas[k]].type) > rank) return ctas[k];}
      return ctas.length ? ctas[ctas.length - 1] + 1 : fields.length;
    }
    // The Builder pins Image/Logo first in the Structure panel wherever it sits
    // in the markup; pinned there it mustn't anchor where a field goes
    // (Template 0's logo comes after the address list, which put re-added
    // fields above the title).
    var imagePinned = fields.length && fields[0].type === 'image';
    for (var i = rank - 1; i >= 0; i--) {
      if (order[i] === 'image' && imagePinned) continue;
      var previous = fields.findIndex(function (f) {return f.type === order[i];});
      if (previous >= 0) return previous + 1;
    }
    for (var j = rank + 1; j < order.length; j++) {
      if (order[j] === 'image' && imagePinned) continue;
      var next = fields.findIndex(function (f) {return f.type === order[j];});
      if (next >= 0) return next;
    }
    return 0;
  }
  // Status/hours sit one level deeper only on templates that collapse them into a
  // single open/closed-vs-hours slot (a dedicated status-box div wrapping its own
  // mini <ul>). Templates that just list hours as a plain <li> among its siblings
  // (e.g. inside the same <ul> as address/phone/email) have no such wrapper, so
  // climbing there would grab that whole shared <ul> instead of the one field.
  function statusHoursUnit(node, part) {
    if (part !== 'list') return node;
    var candidate = node.parent && node.parent.parent;
    return candidate && !/^<ul\b/.test(candidate.open) ? candidate : node;
  }
  // Most infobox templates render address as a bare element (e.g. <span
  // class="sl-tag">), so no climb is needed. Template 6 is the exception,
  // wrapping it in the same .info-addr-inner/.pol-12 pattern email/phone use
  // — climb only when that specific wrapper is actually present, so other
  // templates' plain address markup is never affected.
  function infoAddressUnit(node) {
    var wrapper = node.parent;
    return wrapper && /\binfo-addr-inner\b/.test(wrapper.open) ? wrapper.parent : node;
  }
  // A field's matched class is sometimes on an inner element (e.g. the <a>
  // inside <li><a class="s-visit-website">) rather than the row itself —
  // template-3's Website link sits as its own <li> in the same <ul> as
  // address/phone/email. Without this, that <li> (with its icon) never gets
  // recognized as one row, so it can't join that shared list's lock group and
  // ends up a stray "Actions (CTA)" field wherever it's dragged.
  function liUnit(node, part) {
    if (part !== 'list') return node;
    if (/^<li\b/.test(node.open)) return node;
    var parent = node.parent;
    return parent && /^<li\b/.test(parent.open) ? parent : node;
  }
  // A field's built-in bottom spacing (Custom Text/Button start at 14), as
  // opposed to one the user picked — only the latter needs !important.
  function field0Bottom(type) {return type === 'text' ? 14 : 6;}
  function compile(source, fields, part, options) {
    var tree = parse(source.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/g, ''));
    // Native field order, to tell a field that already sits right above a
    // li-group in the template (Template 3's Categories) from one dragged there.
    var nativeOrder = detectOrder(source.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/g, ''), part).filter(function (type) {return type !== 'image';});
    // Template 3's Categories natively sits above the address list. Moving it
    // down must move its own node, not pull every earlier field up above it.
    var moveDownTypes = part !== 'list' || !options ? [] : options.template === 'template-3' ? ['categories'] : options.template === 'template-list' ? ['categories', 'rating'] : [];
    function moveDownIndex(type) {return fields.findIndex(function (f) {return f.type === type;});}
    var placed = [];
    // Template 4's Store List: Store Title has its own box beside the logo.
    // Fields flagged titleBox go into that box under the title; every other
    // content field is laid down in Structure order, each right after the
    // previous one, so dragging one down moves it instead of pulling the
    // fields it passed up into the title box.
    var titleBoxMode = !!(options && options.template === 'template-4' && part === 'list');
    var lastBox = null, lastFlow = null, titleBoxNode = null;
    var hasStoreStatusMarkup = part === 'list' && /class="[^"]*\bsl-store-status\b/.test(source);
    var groups = liGroups(source, part);
    var blocks = {}, nodes = {}, image, contentColumn, imageRow;
    var classes = part === 'list' ? {title:'sl-addr-list-title', address:'sl-addr', email:'sl-email', phone:'sl-phone', status:'sl-store-status', hours:'sl-hours', categories:'sl-categories', description:'sl-desc', distance:'sl-miles', directions:'s-direction', website:'s-visit-website'} : {address:'sl-tag', hours:'txt-hours', description:'short-desc', distance:'icon-location-1', categories:'sl-cat-tag'};
    Object.keys(classes).forEach(function (type) {nodes[type] = byClass(tree, classes[type]);});
    if (part === 'infobox') {
      nodes.title = find(tree, function (n) {return /^<h3\b/.test(n.open);});
      ['email','phone'].forEach(function (type) {nodes[type] = find(tree, function (n) {return !isComment(n) && n.open.indexOf('href="' + (type === 'email' ? 'mailto:' : 'tel:')) >= 0;});});
    }
    // Where a field moved out of the group's <ul> entirely (ahead of its
    // first member, or past its last) actually belongs: the same row-level
    // container Custom Text/Button land in below. Most templates' <ul> sits
    // directly inside it already; Template 1 nests it a couple of Bootstrap
    // column divs deeper (.addr-loc > .pol-12 > ul), so climbing is needed
    // there or the moved field ends up trapped inside that column instead of
    // beside the group as a whole.
    // Template 5's InfoBox is a side panel with no .infowindowContent; its
    // fields sit directly in .sl-addr-sec instead.
    // Template 7's list row is logo | details | buttons side by side, so its
    // content column is .sl7-store-details; its InfoBox uses .sl7-popup-details.
    var rowContainer = (options && options.template === 'template-7' && part === 'list' && byClass(tree, 'sl7-store-details'))
      || byClass(tree, part === 'list' ? 'sl-addr-sec' : 'infowindowContent')
      // Template List has no .sl-addr-sec; its left content column is .sl-item-content.
      || (part === 'list' ? byClass(tree, 'sl-item-content') : null)
      // Template List 2: the block holding the Address List (.asl-item-box).
      || (part === 'list' && byClass(tree, 'asl-item-box') ? byClass(tree, 'asl-item-box').parent : null)
      || (part === 'infobox' ? byClass(tree, 'sl-addr-sec') || byClass(tree, 'sl7-popup-details') : null);
    function containsNode(ancestor, target) {
      var n = target;
      while (n) {if (n === ancestor) return true; n = n.parent;}
      return false;
    }
    function climbToRowChild(n) {
      while (rowContainer && n.parent && n.parent !== rowContainer && n.parent.parent) {
        var candidate = n.parent;
        // Several templates (e.g. Template 0, 2, 4, 6, 7) nest the title
        // inside the same wrapper as the address <ul> itself, at varying
        // depths (unlike Template 1/3, where it's a separate sibling further
        // out) — climbing past whatever level first brings the title into
        // our own subtree would land the dragged field above the title too,
        // so stop one level short of that instead.
        if (nodes.title && containsNode(candidate, nodes.title) && !containsNode(n, nodes.title)) break;
        n = candidate;
      }
      return n;
    }
    var imageNode = byClass(tree, part === 'list' ? 'sl-logo-cont' : 'img_box');
    // Template 5's and 6's InfoBox logos sit above/under the title rather than
    // in a column beside the content, so they can be shown/hidden but not moved.
    var inlineLogo = !imageNode && part === 'infobox' ? (byClass(tree, 'sl-store-logo') || byClass(tree, 'image_map_popup') || byClass(tree, 'sl7-popup-image')) : null;
    if (inlineLogo) image = wrapIf(inlineLogo);
    // Template List's logo column is itself the .asl-logo-box (no inner
    // .sl-logo-cont), so it is the image unit as-is.
    var listLogoBox = !imageNode && part === 'list' ? byClass(tree, 'asl-logo-box') : null;
    if (listLogoBox) {
      image = wrapIf(listLogoBox);
      imageRow = image.parent;
      contentColumn = imageRow.children.filter(function (n) {return /^<div\b/.test(n.open);})[0];
    }
    if (imageNode) {
      image = wrapIf(imageNode.parent);
      imageRow = image.parent;
      contentColumn = imageRow.children.filter(function (n) {return /^<div\b/.test(n.open);})[0];
    }
    Object.keys(nodes).forEach(function (type) {
      var node = nodes[type]; if (!node) return;
      var unit = node, flexRow;
      if (part === 'infobox' && ['email','phone','hours','distance'].indexOf(type) >= 0) {
        // node.parent (.info-addr-inner) is the actual flex row pairing the
        // icon with the text — text-align on an ancestor has no effect on a
        // flex child's own position, so alignment needs justify-content set
        // directly on this row instead (handled where styles are applied).
        flexRow = node.parent;
        unit = flexRow.parent;
      }
      if (part === 'infobox' && type === 'address') unit = infoAddressUnit(node);
      if (part === 'list' && (type === 'status' || type === 'hours')) unit = statusHoursUnit(node, part);
      if (type !== 'status' && type !== 'hours') unit = liUnit(unit, part);
      // Template List 2: each button sits in its own column of the buttons
      // .sl-row, so the column moves with it instead of the button alone.
      if (part === 'list' && (type === 'directions' || type === 'website') && unit === node && node.parent && /\bclass="[^"]*\bpol-/.test(node.parent.open) && hasClass(wrapIf(node.parent).parent || {open: ''}, 'sl-row')) unit = node.parent;
      // wrapIf's {{if}} wrapper is right for moving/removing the field as a
      // whole, but it isn't an actual tag — style attributes and the
      // click-to-select marker need a real element, so keep the pre-wrap
      // unit (still the full icon+text row) for those separately.
      // Style/marker attributes need a real tag; when the unit is a template
      // block (e.g. Template 7's whole status-or-hours {{if}}), use the
      // matched element inside it.
      var leaf = isTag(unit) ? unit : node;
      unit = wrapIf(unit);
      // Template List 2 wraps Description in {{if description}}<div class="">;
      // take that whole block, or a field dropped before Description would
      // land inside its condition and vanish for stores without one.
      if (part === 'list' && type === 'description' && unit.parent && /^<div(?:\s+class="\s*")?>$/.test(unit.parent.open) && unit.parent.parent && /^\{\{if description\}\}$/.test(unit.parent.parent.open)) unit = unit.parent.parent;
      blocks[type] = {node: unit, leaf: leaf, flexRow: flexRow};
    });
    var social = find(tree, function (node) {return node.open === '{{:social_icons}}';});
    if (social) blocks.social = {node:social};
    // Template List prints {{stars rating}}{{/stars}} natively under the
    // title as two bare tags. That native markup IS the Rating field (same
    // look as the default): wrap it in one element so it can be moved,
    // styled, selected and removed like any other field.
    var nativeStars = part === 'list' ? find(tree, function (n) {return n.open === '{{stars rating}}';}) : null;
    if (nativeStars && nativeStars.parent) {
      var starsParent = nativeStars.parent, starsAt = starsParent.children.indexOf(nativeStars), starsEnd = starsParent.children[starsAt + 1];
      var starsWrap = {open: '<div class="sl-rating-wrap">', close: '</div>', children: [], parent: starsParent};
      starsParent.children.splice(starsAt, starsEnd && starsEnd.open === '{{/stars}}' ? 2 : 1, starsWrap).forEach(function (n) {n.parent = starsWrap; starsWrap.children.push(n);});
      blocks.rating = {node: starsWrap, leaf: starsWrap};
    }
    Object.keys(blocks).forEach(function (type) {
      if (!fields.some(function (f) {return f.type === type && f.visible;})) remove(blocks[type].node);
    });
    fields.forEach(function (item, index) {
      if (!item.visible || item.type === 'image') return;
      var entry = blocks[item.type], node = entry && entry.node;
      if (!node && (item.type === 'text' || item.type === 'custom')) {
        var customTarget = item.type === 'custom' && item.openLink === 'new' ? ' target="_blank" rel="noopener"' : '';
        var customHref = item.type === 'custom' && item.linkField ? '{{:' + item.linkField + '}}' : escape(item.url);
        // Wrap Custom Text in the same class Description uses so it picks up
        // that field's text color by default, instead of whatever color a
        // bare <p> would inherit from its actual drop position.
        // Custom Button's label is wrapped in [brackets], the same convention
        // every other built-in button label (Directions, Website…) uses so
        // the string translation tooling picks it up.
        // The InfoBox's own Directions/Zoom/Website links aren't in this
        // static markup at all — panel.js injects them at runtime as plain
        // <a class="action ...">, not .btn.btn-asl — so Custom Button matches
        // that same "action" class there instead of the List's button look.
        var customButtonClass = part === 'infobox' ? 'action sl-stop-action' : 'btn btn-asl sl-stop-action';
        // Template List's buttons are <li>s in the right column's <ul>
        // (no .sl-act-btns), so Custom Button joins them as one more <li>.
        var ctaList = item.type === 'custom' && part === 'list' && !byClass(tree, 'sl-act-btns') && nodes.directions ? liUnit(nodes.directions, part).parent : null;
        if (ctaList && !/^<ul\b/.test(ctaList.open)) ctaList = null;
        // Template List 2's buttons each sit in a Bootstrap column inside
        // .sl-act-btns > .sl-row; Custom Button joins that row as one more.
        var ctaRow = item.type === 'custom' && part === 'list' && !ctaList && nodes.directions && /\bpol-/.test((nodes.directions.parent || {}).open || '') && hasClass(nodes.directions.parent.parent || {open: '', children: []}, 'sl-row') ? nodes.directions.parent.parent : null;
        // Custom Text's own content is bracketed too, same as every button
        // label here — helper.php's social_icons()-style translation pass
        // picks up any [...] in the compiled content and runs it through
        // esc_attr__(), so site translators can localize it like Directions/Website.
        var innerMarkup = ctaRow ? '<div class="pol-12"><a class="btn btn-asl w-100 sl-stop-action" href="' + customHref + '"' + customTarget + '>[' + escape(item.text) + ']</a></div>' : ctaList ? '<li><a class="web-btn sl-stop-action" href="' + customHref + '"' + customTarget + '>[' + escape(item.text) + ']</a></li>' : item.type === 'text' ? '<div class="' + (part === 'list' ? 'sl-desc' : 'short-desc') + '"><p>[' + escape(item.text) + ']</p></div>' : '<a class="' + customButtonClass + '" href="' + customHref + '"' + customTarget + '>[' + escape(item.text) + ']</a>';
        // Custom Button's href is a per-store field ({{:linkField}}), so gate
        // the whole button on that same field with {{if}}, like every native
        // link — a store missing it (e.g. no Website) shows no dead button.
        var markup = item.type === 'custom' && item.linkField ? '{{if ' + item.linkField + '}}' + innerMarkup + '{{/if}}' : innerMarkup;
        node = parse(markup).children[0];
        var top = item.type === 'custom' && item.linkField ? node.children.filter(isTag)[0] : node;
        var host = ctaRow ? ctaRow : ctaList ? ctaList : item.type === 'custom'
          ? (part === 'list' ? byClass(tree, 'sl-act-btns') : byClass(tree, 'asl-buttons'))
          : rowContainer;
        node.parent = host; host.children.push(node);
        // Template List / List 2 wrap Custom Button in an <li> / column;
        // its button styles belong on the <a> itself, not that wrapper.
        entry = {node: node, leaf: (ctaRow || ctaList) ? top.children.filter(isTag)[0] : (top !== node ? top : undefined), synthesized: true};
      }
      // Distance is addable even on templates whose markup never shows it by
      // default (e.g. Template 4's list) — give it the same fresh-node
      // treatment as Text/Custom above, instead of silently doing nothing.
      // Wrapped in {{if dist_str}} like every template's native distance
      // markup, so it still hides itself when there's no distance to show;
      // entry.leaf points past that wrapper at the actual <div>, same as the
      // flex-row fields above, since {{if}} itself isn't a stylable tag.
      if (!node && item.type === 'distance') {
        var distDiv = {open: '<div class="sl-miles">', close: '</div>', children: [{open: '{{:dist_str}}', close: '', children: []}]};
        var distIf = {open: '{{if dist_str}}', close: '{{/if}}', children: [distDiv]};
        distDiv.children[0].parent = distDiv;
        distDiv.parent = distIf;
        var distHost = rowContainer;
        distIf.parent = distHost;
        distHost.children.push(distIf);
        node = distIf;
        entry = {node: distIf, leaf: distDiv, synthesized: true};
      }
      // Rating Stars has no native markup in any template — it's entirely
      // opt-in (see https://agilestorelocator.com/wiki/how-to-include-rating-stars/).
      // Its own <ul> (not a child of the Address List's <ul>) keeps it a free,
      // independent row — same host/treatment as Distance above — instead of
      // tying it to the Address List group.
      if (!node && item.type === 'rating') {
        var ratingParsed = parse('{{if rating}}<ul><li class="sl-categories"><span class="txt-stars">{{stars rating}}{{/stars}}</span></li></ul>{{/if}}');
        var ratingIf = ratingParsed.children[0], ratingUl = ratingIf.children[0], ratingLi = ratingUl.children[0];
        var ratingHost = rowContainer;
        ratingIf.parent = ratingHost;
        ratingHost.children.push(ratingIf);
        node = ratingIf;
        entry = {node: ratingIf, leaf: ratingLi, synthesized: true};
      }
      if (!node) return;
      // Style/select the field's whole row (icon + text together), not just
      // whichever inner element its class/href happened to be matched on —
      // that inner element is sometimes just the bare icon (distance) or a
      // bare inline <a> (email/phone), where text-align has no effect and
      // the Builder's click-to-select outline would wrap only that one part.
      // entry.leaf (set above) is that row, pre-{{if}}-wrap, so it's always
      // a real tag; node itself is used when there's no such distinction.
      var leaf = (entry && entry.leaf) || node;
      // For the flex icon-rows (email/phone/hours/distance in the InfoBox),
      // the template's own CSS sets color/font-size on the inner text
      // element itself (e.g. ".info-addr-inner a"), which wins over anything
      // inherited from leaf's wrapper — color/font-size/margin have to be
      // set on that same inner element to actually take effect, same as
      // before leaf was moved outward for text-align/selection purposes.
      var styleLeaf = (entry && entry.flexRow) ? nodes[item.type] : leaf;
      // Directions/Website wrapped in an <li>/column (Template List, List 2):
      // their colors belong on the button itself, not on the wrapper.
      if ((item.type === 'directions' || item.type === 'website') && isTag(styleLeaf) && !/^<(a|button)\b/.test(styleLeaf.open)) {
        var innerButton = find(styleLeaf, function (n) {return /^<(a|button)\b/.test(n.open);});
        if (innerButton) styleLeaf = innerButton;
      }
      if (item.type === 'website') {
        var websiteLink = find(node, function (n) {return /^<a\b/.test(n.open) && /\btarget="/.test(n.open);});
        if (websiteLink) websiteLink.open = websiteLink.open.replace(/\btarget="[^"]*"/, 'target="' + (item.openLink === 'same' ? '_self' : '_blank') + '"');
      }
      if (item.type === 'directions') {
        var directionsBtn = find(node, function (n) {return /^<button\b/.test(n.open);}) || node;
        directionsBtn.open = directionsBtn.open.replace(/\s*data-asl-target="[^"]*"/, '').replace(/>$/, ' data-asl-target="' + (item.openLink === 'same' ? '_self' : '_blank') + '">');
      }
      var styles = [];
      // Custom Button is a real <a class="btn btn-asl">, centered by its own
      // flex layout — unlike Text/Distance it has no use for text-align.
      if (item.align !== 'left' && item.type !== 'custom') styles.push('text-align:' + item.align);
      // Spacing the user picked must beat the templates' own !important
      // margins (List 2's .m-0, its .addr-loc li reset, …).
      if (item.top) styles.push('margin-top:' + Number(item.top) + 'px' + (item.type === 'text' && Number(item.top) === 10 ? '' : ' !important'));
      // A field dragged to sit directly above a li-group (e.g. the address
      // list) has no default bottom spacing of its own — the gap normally
      // comes from whatever used to be there. Give it a sensible default
      // only when the user hasn't already chosen a custom bottom spacing.
      var nextVisible = groups && fields.slice(index + 1).filter(function (f) {return f.visible && f.type !== 'image';})[0];
      var entersGroup = groups && groups[item.type] === undefined && nextVisible && groups[nextVisible.type] !== undefined;
      // Already above that group in the template's own markup: keep its native spacing.
      var nativeNext = nativeOrder[nativeOrder.indexOf(item.type) + 1];
      if (entersGroup && nativeOrder.indexOf(item.type) >= 0 && nativeNext && groups[nativeNext] !== undefined) entersGroup = false;
      if (item.bottom !== 6) styles.push('margin-bottom:' + Number(item.bottom) + 'px' + (item.bottom !== field0Bottom(item.type) ? ' !important' : ''));
      else if (entersGroup) styles.push('margin-bottom:14px');
      // Custom Text/Button and a synthesized Distance don't exist in the
      // template's own markup at all, so there's no class-based CSS giving
      // them a font-size/color — every template already exposes these as
      // CSS custom properties (set from this same Appearance tab), so fall
      // back to those instead of inheriting whatever the drop position
      // happens to have (or leaving it to the browser default).
      if (item.type === 'custom') {
        // Custom Button's own markup is just a bare <a class="btn btn-asl">,
        // which only picks up the generic --sl-primary button styling — the
        // actual action-button look (background/border/text color/size) is
        // scoped to the s-direction/s-visit-website classes it doesn't have,
        // so fall back to those same custom properties explicitly here.
        // A color the user picked must beat the templates' own !important
        // button colors.
        if (item.color) styles.push('color:' + item.color + ' !important');
        else styles.push('color:var(--sl-action-btn-color,#fff)');
        if (item.bg) styles.push('background-color:' + item.bg + ' !important', 'border-color:' + item.bg + ' !important');
        else styles.push('background-color:var(--sl-action-btn-bg,#002e5f)', 'border-color:var(--sl-action-btn-bg,#002e5f)');
        if (item.size) styles.push('font-size:' + item.size);
        else styles.push('font-size:var(--sl-btn-size,15px)');
      } else {
        // Button background (Directions/Website); the Builder only offers it
        // for CTA buttons.
        // Templates style their buttons with !important, so a color the user
        // picked for a button has to be !important too to show at all.
        var isButton = item.type === 'directions' || item.type === 'website';
        if (item.bg && isButton) styles.push('background-color:' + item.bg + ' !important', 'border-color:' + item.bg + ' !important');
        if (item.color) styles.push('color:' + item.color + ' !important');
        else if (entry && entry.synthesized) styles.push('color:var(--sl-color,#333)');
        // A picked size must beat the templates' own !important font sizes.
        if (item.size) styles.push('font-size:' + item.size + ' !important');
        else if (entry && entry.synthesized) styles.push('font-size:var(--sl-font-size,13px)');
      }
      // Custom Button: center its label the way the native buttons' own
      // classes do (List 2's .s-direction is display:flex/align-items:center);
      // a plain line-height leaves it stuck to the top of a fixed-height .btn.
      // Inside its own <li>/column wrapper (Template List, List 2) the button
      // fills that wrapper like the native ones; in a shared button row it
      // stays inline beside them.
      if (item.type === 'custom') styles.push(entry && entry.leaf && entry.leaf !== entry.node ? 'display:flex' : 'display:inline-flex', 'align-items:center', 'justify-content:center');
      else if (entry && entry.synthesized) styles.push('line-height:1.2');
      // Colors go on the inner element (a button, an InfoBox row's text), but
      // spacing belongs on the wrapper that actually sits in the flow (List 2's
      // column, Template List's <li>, the InfoBox row itself).
      // Vertical margins do nothing on an inline element (the InfoBox's
      // <span class="sl-tag"> Address), so make it inline-block once the
      // user actually picks a spacing for it.
      var marginTarget = styleLeaf !== leaf && isTag(leaf) ? leaf : styleLeaf;
      if (isTag(marginTarget) && /^<(span|a)\b/.test(marginTarget.open) && !styles.some(function (d) {return /^display:/.test(d);}) && styles.some(function (d) {return /^margin-/.test(d) && /!important/.test(d);})) styles.push('display:inline-block');
      if (styleLeaf !== leaf && isTag(leaf)) {
        var margins = styles.filter(function (d) {return /^(margin-|display:inline-block)/.test(d);});
        styles = styles.filter(function (d) {return !/^(margin-|display:inline-block)/.test(d);});
        if (margins.length) leaf.open = /\bstyle="/.test(leaf.open) ? leaf.open.replace(/\bstyle="/, 'style="' + margins.join(';') + ';') : leaf.open.replace(/>$/, ' style="' + margins.join(';') + '">');
      }
      if (styles.length && isTag(styleLeaf) && /\bstyle="/.test(styleLeaf.open)) styleLeaf.open = styleLeaf.open.replace(/\bstyle="/, 'style="' + styles.join(';') + ';');
      else if (styles.length && isTag(styleLeaf)) styleLeaf.open = styleLeaf.open.replace(/>$/, ' style="' + styles.join(';') + '">');
      // The picked color/size has to reach the text itself: a button's label
      // (Template 0's <span class="sl-act-btn-text">) or a row's inner
      // <a>/<span>/<p> often has its own (sometimes !important) template
      // color and font size, which would otherwise win over the wrapper's.
      var isBtnType = item.type === 'directions' || item.type === 'website' || item.type === 'custom';
      var innerTags = isBtnType ? /^<(span|i)\b/ : /^<(a|span|p|div|strong|b|em|small)\b/;
      var innerStyle = [];
      if (item.color) innerStyle.push('color:' + item.color + ' !important');
      if (item.size) innerStyle.push('font-size:' + item.size + ' !important');
      if (innerStyle.length && isTag(styleLeaf)) {
        (function paint(n) {n.children.forEach(function (c) {if (innerTags.test(c.open)) {c.open = /\bstyle="/.test(c.open) ? c.open.replace(/\bstyle="/, 'style="' + innerStyle.join(';') + ';') : c.open.replace(/>$/, ' style="' + innerStyle.join(';') + '">');} if (c.children && c.children.length) paint(c);});})(styleLeaf);
      }
      if (isTag(leaf)) leaf.open = leaf.open.replace(/>$/, ' data-asl-structure-field="' + index + '">');
      // text-align on leaf (the icon+text row's outer wrapper) has no effect
      // when the row itself is a flex container (icon and text as separate
      // flex items) — give it a matching justify-content directly instead.
      if (entry && entry.flexRow && item.align !== 'left') {
        var justify = item.align === 'center' ? 'center' : 'flex-end';
        var flexRow = entry.flexRow;
        flexRow.open = /\bstyle="/.test(flexRow.open)
          ? flexRow.open.replace(/\bstyle="/, 'style="justify-content:' + justify + ';')
          : flexRow.open.replace(/>$/, ' style="justify-content:' + justify + ';">');
      }
      if (!item.icon) {
        var icon = find(node, function (n) {return /^<i\b/.test(n.open);}); if (icon) remove(icon);
      }
      if (item.showLabel) leaf.children.unshift({open:'<strong>' + escape(item.label) + ': </strong>',close:'',children:[]});
      if (item.type === 'description' && item.mode !== 'auto') {
        var choice = find(node, function (n) {return n.open === '{{if desc_link}}';});
        if (choice) choice.open = '{{if ' + (item.mode === 'link' ? 'true' : 'false') + '}}';
      }
      if (titleBoxMode && item.type === 'title') {lastBox = node; titleBoxNode = node.parent;}
      if (titleBoxMode && lastBox && item.type !== 'title' && !/^(directions|zoom|website|custom)$/.test(item.type)) {
        var order = [];
        (function walk(n) {order.push(n);n.children.forEach(walk);})(tree);
        var addrLoc = byClass(tree, 'addr-loc');
        if (item.titleBox) {
          remove(node);
          node.parent = lastBox.parent;
          lastBox.parent.children.splice(lastBox.parent.children.indexOf(lastBox) + 1, 0, node);
          lastBox = node;
        } else if (lastFlow && (entry.synthesized || order.indexOf(node) < order.indexOf(lastFlow))) {
          var after = lastFlow, moving = node;
          var list = isLiUnit(node) ? node.parent : null;
          while (list && !/^<ul\b/.test(list.open)) list = list.parent;
          if (list && containsNode(list, lastFlow)) {
            // A list member follows its neighbour inside their shared <ul>.
            while (after.parent !== list) after = after.parent;
          } else {
            // Anything else — including a list's first member, which brings its
            // whole <ul> along — lands beside the previous field's whole row.
            if (list) {moving = list; while (moving.parent && /^\{\{(?:if|for) /.test(moving.parent.open)) moving = moving.parent;}
            while (after.parent && /^(?:<ul\b|<li\b|\{\{(?:if|for) )/.test(after.parent.open)) after = after.parent;
          }
          remove(moving);
          moving.parent = after.parent;
          after.parent.children.splice(after.parent.children.indexOf(after) + 1, 0, moving);
        } else if (!lastFlow && addrLoc && (entry.synthesized || containsNode(titleBoxNode, node))) {
          // First field below the title box: where Address natively sits.
          remove(node);
          node.parent = addrLoc;
          addrLoc.children.unshift(node);
        }
        if (!item.titleBox) lastFlow = node;
        placed.push(node);
        return;
      }
      var sequence = [];
      (function walk(n) {sequence.push(n);n.children.forEach(walk);})(tree);
      if (moveDownTypes.indexOf(item.type) >= 0) {
        var lastPlaced = placed.filter(function (n) {return sequence.indexOf(n) >= 0;}).sort(function (a, b) {return sequence.indexOf(b) - sequence.indexOf(a);})[0];
        if (lastPlaced && sequence.indexOf(lastPlaced) > sequence.indexOf(node)) {
          var afterUnit = climbToRowChild(lastPlaced);
          remove(node);
          node.parent = afterUnit.parent;
          afterUnit.parent.children.splice(afterUnit.parent.children.indexOf(afterUnit) + 1, 0, node);
          sequence = [];
          (function walk(n) {sequence.push(n);n.children.forEach(walk);})(tree);
        }
      }
      var following = fields.slice(index + 1).filter(function(f) {return f.visible && blocks[f.type] && f.type !== 'image' && !(moveDownTypes.indexOf(f.type) >= 0 && index < moveDownIndex(f.type));}).map(function(f) {return blocks[f.type].node;});
      following.sort(function(a,b) {return sequence.indexOf(a)-sequence.indexOf(b);});
      var anchor = following[0];
      var isActionField = /^(directions|zoom|website|custom)$/.test(item.type);
      var actionsBox = byClass(tree, part === 'list' ? 'sl-act-btns' : 'asl-buttons');
      // InfoBox Directions/Zoom/Website aren't in the static markup (panel.js
      // injects them into .asl-buttons at runtime), so the last content field
      // finds no anchor and would stay appended below the buttons.
      if (!anchor && part === 'infobox' && !isActionField) anchor = actionsBox;
      // List 2's Social natively lives inside the buttons box (above the
      // buttons row); it stays there instead of being pushed out before it.
      if (item.type === 'social' && actionsBox && containsNode(actionsBox, node) && (!anchor || containsNode(actionsBox, anchor))) return;
      // A content field never joins the buttons row itself — land before it.
      if (anchor && actionsBox && !isActionField && anchor !== actionsBox && containsNode(actionsBox, anchor)) anchor = actionsBox;
      // When the buttons row sits outside the content column (Template 7's
      // logo | details | buttons row), the last content field ends the
      // column instead of becoming a column of its own beside the buttons.
      if (anchor === actionsBox && rowContainer && !containsNode(rowContainer, actionsBox)) {
        var whole = node;
        while (whole.parent && /^\{\{(?:if|for) /.test(whole.parent.open)) whole = whole.parent;
        remove(whole);
        whole.parent = rowContainer;
        rowContainer.children.push(whole);
        anchor = null;
      }
      if (anchor && sequence.indexOf(node) > sequence.indexOf(anchor)) {
        // Do not accidentally make the moved field conditional on its neighbour.
        while (anchor.parent && /^\{\{(?:if|for) /.test(anchor.parent.open)) anchor = anchor.parent;
        var parent = anchor.parent;
        // A field is "li-shaped" only if the node itself (or the {{if}}/{{for}}
        // wrapping it directly) is an <li> — not if some unrelated nested
        // widget (e.g. the categories list) happens to contain <li>s too.
        var isLi = isLiUnit(node);
        remove(node);
        // Bootstrap-style grid rows (the infobox's .info-addr .sl-row) wrap
        // every cell in its own .pol-* column div, possibly behind a
        // {{if}}. A field moved in from outside that row (e.g. description)
        // needs the same wrapper, or it renders unsized and crowds its
        // new neighbour.
        var hasColumnClass = function (n) {
          if (/\bclass="[^"]*\bpol-/.test(n.open)) return true;
          if (/^\{\{(?:if|for) /.test(n.open)) return n.children.some(hasColumnClass);
          return false;
        };
        if (/^<div class="sl-row">/.test(parent.open) && parent.children.some(hasColumnClass) && !hasColumnClass(node)) {
          var column = {open: '<div class="pol-12">', close: '</div>', children: [node], parent: parent};
          node.parent = column; node = column;
        }
        if (/^<ul\b/.test(parent.open) && !isLi && parent.children.slice(0, parent.children.indexOf(anchor)).some(isLiUnit)) {
          var listParent = parent.parent;
          var suffix = {open:parent.open,close:parent.close,children:parent.children.splice(parent.children.indexOf(anchor)),parent:listParent};
          suffix.children.forEach(function(n) {n.parent=suffix;});
          node.parent=listParent;
          listParent.children.splice(listParent.children.indexOf(parent)+1,0,node,suffix);
        } else if (/^<ul\b/.test(parent.open) && !isLi) {
          // Landing before the group's first member — nothing needs
          // splitting, the whole <ul> just stays put after the moved field.
          // Land beside the group's own row unit, not inside whatever
          // wrapper divs sit between the <ul> and that row (see rowContainer
          // above), or the field ends up trapped inside them instead.
          var rowUnit = climbToRowChild(parent), rowParent = rowUnit.parent;
          node.parent = rowParent;
          rowParent.children.splice(rowParent.children.indexOf(rowUnit), 0, node);
        } else if (isLi && !/^<ul\b/.test(parent.open)) {
          var list = {open:'<ul>',close:'</ul>',children:[node],parent:parent};
          node.parent=list;parent.children.splice(parent.children.indexOf(anchor),0,list);
        } else {node.parent=parent;parent.children.splice(parent.children.indexOf(anchor),0,node);}
        // Hours-only templates already control their hours field in the native markup.
        // Add the status switch only when this template also has a status field.
        if (part === 'list' && (item.type === 'status' || item.type === 'hours' && hasStoreStatusMarkup)) {
          var condition = {open:'{{if ' + (item.type === 'status' ? 'show_store_status' : '!show_store_status') + '}}',close:'{{/if}}',children:[node],parent:node.parent};
          node.parent.children.splice(node.parent.children.indexOf(node),1,condition);node.parent=condition;
        }
      }
      placed.push(node);
    });
    var imageField = fields.filter(function (f) {return f.type === 'image' && f.visible;})[0];
    // Logo removed: the content column takes the full row. Only its width
    // changes — its padding and other classes stay (Template 6's column is
    // also addr-loc/flex-column, and dropping its padding pushed the InfoBox
    // address past the card edge).
    if (image && !imageField) {remove(image);if (contentColumn) contentColumn.open = contentColumn.open.replace(/class="([^"]*)"/, function (m, cls) {
      var rest = cls.replace(/\{\{if path\}\}[\s\S]*?\{\{else\}\}([\s\S]*?)\{\{\/if\}\}/, '$1').replace(/\bpol-(?:(?:xs|sm|md|lg|xl)-)?\d+\b/g, '').replace(/\s+/g, ' ').trim();
      return 'class="pol-12' + (rest ? ' ' + rest : '') + '"';
    });}
    // Some InfoBoxes (e.g. Template 0) also show the logo as a banner above the
    // title; with Image/Logo removed, that one goes too.
    var banner = part === 'infobox' && !imageField && byClass(tree, 'image_map_popup');
    if (banner) remove(wrapIf(banner));
    // Only the "left" case actually needs to move anything when the image
    // already opens the row in the template's own markup (most templates);
    // but for the templates where the image instead CLOSES the row by
    // default, asking for "right" is a no-op without this — the image
    // just stays wherever the source already had it.
    var nativeLeft = image && contentColumn && imageRow.children.indexOf(image) < imageRow.children.indexOf(contentColumn);
    if (image && imageField && !inlineLogo && imageField.position === 'left') {remove(image);imageRow.children.unshift(image);}
    else if (image && imageField && !inlineLogo && imageField.position === 'right') {remove(image);imageRow.children.push(image);}
    // Moving the logo to the other side: when the text column has no padding
    // on the side now facing the logo (Template 0's Store List: content pl-0,
    // logo right), the logo's fixed-width image runs past its narrow column
    // and touches the text. Give the text column that padding back — only for
    // stores that have a logo, so the rest keep their text flush as before.
    // Columns with padding of their own (Templates 1 and 6) are left alone.
    if (image && imageField && !inlineLogo && contentColumn && (imageField.position === 'left') !== nativeLeft) {
      var facing = imageField.position === 'left' ? 'pl' : 'pr';
      contentColumn.open = contentColumn.open.replace(/class="([^"]*)"/, function (m, cls) {
        return 'class="' + cls.replace(new RegExp('\\b' + facing + '-0\\b'), '{{if path}}' + facing + '-3{{else}}' + facing + '-0{{/if}}') + '"';
      });
    }
    if (part === 'infobox') {
      var actions = byClass(tree,'asl-buttons');
      if (actions) {
        // Custom Button is listed too (as its sl-stop-action class) so the
        // runtime can slot it among the injected buttons in Structure order.
        var allowed = fields.filter(function (f) {return f.visible && /^(directions|website|zoom|custom)$/.test(f.type);}).map(function (f) {return {directions:'directions',website:'a-website',zoom:'zoomhere',custom:'sl-stop-action'}[f.type];});
        actions.open = actions.open.replace(/>$/, ' data-builder-actions="' + allowed.join(' ') + '">');
        var rules = ['directions','zoomhere','a-website'].filter(function (name) {return allowed.indexOf(name) < 0;}).map(function (name) {
          // No [attr] selectors here: the template's word replacement eats
          // anything in square brackets (it treats "[...]" as a label).
          return '.asl-buttons>.' + name + '{display:none!important}';
        }).join('');
        // These buttons are injected at runtime, not in the markup, so their
        // Builder colors/size go in the same scoped rule instead of inline.
        fields.forEach(function (f) {
          var name = {directions:'directions',website:'a-website',zoom:'zoomhere'}[f.type];
          if (!name) return;
          var decl = [];
          if (f.bg) decl.push('background-color:' + f.bg + '!important', 'border-color:' + f.bg + '!important');
          if (f.color) decl.push('color:' + f.color + '!important');
          if (f.size) decl.push('font-size:' + f.size + '!important');
          // :not(#…) adds ID-level specificity without having to match an id,
          // to beat the templates' own #asl-storelocator … !important rules.
          if (decl.length) rules += '.asl-buttons:not(#asl-b1):not(#asl-b2):not(#asl-b3)>.' + name + '{' + decl.join(';') + '}' + (f.color ? '.asl-buttons:not(#asl-b1):not(#asl-b2):not(#asl-b3)>.' + name + ' *{color:' + f.color + '!important}' : '');
        });
        if (rules) actions.children.push({open:'<style>' + rules + '</style>',close:'',children:[]});
      }
    }
    var result = print(tree);
    var metadata = btoa(unescape(encodeURIComponent(JSON.stringify({version:1,section:part,fields:fields,source:source}))));
    return result.replace(/(<(?:li|div)\b[^>]*>)/, '$1<!--ASL-UI-STRUCTURE-0:' + metadata + '-->');
  }
  // Fields that render as an <li> share their position with whichever <ul> holds
  // them, so reordering one outside that <ul> (e.g. ahead of a title that lives
  // in a different part of the markup entirely) produces structurally bogus
  // markup. Group li-shaped fields by their real <ul> ancestor, per template, so
  // the Builder can keep each group's members contiguous and let everything else
  // move freely.
  function liGroups(source, part) {
    var tree = parse(source.replace(/<!--ASL-UI-STRUCTURE-0:[\s\S]*?-->/g, ''));
    var classes = part === 'list' ? {title:'sl-addr-list-title', address:'sl-addr', email:'sl-email', phone:'sl-phone', status:'sl-store-status', hours:'sl-hours', categories:'sl-categories', description:'sl-desc', distance:'sl-miles', directions:'s-direction', website:'s-visit-website'} : {address:'sl-tag', hours:'txt-hours', description:'short-desc', distance:'icon-location-1', categories:'sl-cat-tag'};
    var nodes = {};
    Object.keys(classes).forEach(function (type) {nodes[type] = byClass(tree, classes[type]);});
    if (part === 'infobox') {
      nodes.title = find(tree, function (n) {return /^<h3\b/.test(n.open);});
      ['email','phone'].forEach(function (type) {nodes[type] = find(tree, function (n) {return !isComment(n) && n.open.indexOf('href="' + (type === 'email' ? 'mailto:' : 'tel:')) >= 0;});});
    }
    var groups = {}, uls = [];
    Object.keys(nodes).forEach(function (type) {
      var node = nodes[type]; if (!node) return;
      var unit = node;
      if (part === 'infobox' && ['email','phone','hours','distance'].indexOf(type) >= 0) unit = node.parent.parent;
      if (part === 'infobox' && type === 'address') unit = infoAddressUnit(node);
      if (part === 'list' && (type === 'status' || type === 'hours')) unit = statusHoursUnit(node, part);
      if (type !== 'status' && type !== 'hours') unit = liUnit(unit, part);
      unit = wrapIf(unit);
      // InfoBox: group everything that lives inside .info-addr together,
      // even when the template's own markup for that row isn't an <li> (e.g.
      // Template 0's plain <div class="sl-row">). Dragging one of these
      // fields out from among its siblings — or a foreign field in among
      // them — is exactly what leaves that row's Bootstrap grid columns
      // short of what they expect and breaks the layout.
      if (part === 'infobox') {
        var addrAncestor = unit;
        while (addrAncestor && !hasClass(addrAncestor, 'info-addr')) addrAncestor = addrAncestor.parent;
        if (addrAncestor) {
          var addrIdx = uls.indexOf(addrAncestor);
          if (addrIdx < 0) {addrIdx = uls.length; uls.push(addrAncestor);}
          groups[type] = addrIdx;
          return;
        }
      }
      if (!isLiUnit(unit)) return;
      var ancestor = unit.parent;
      while (ancestor && !/^<ul\b/.test(ancestor.open)) ancestor = ancestor.parent;
      if (!ancestor) return;
      var idx = uls.indexOf(ancestor);
      if (idx < 0) {idx = uls.length; uls.push(ancestor);}
      groups[type] = idx;
    });
    return groups;
  }
  // Template 6's markup has no Email, Categories or Social Icons. The Builder
  // works on a copy of it with them added (in the template's own row style),
  // so they render once added to the layout; compile() drops them again while
  // they aren't in it, and the shipped template file — the un-customized
  // default — is left untouched.
  var extraMarkup = {
    'template-6': {
      list: [
        ['sl-email', /(\{\{if open_hours\}\}\s*<li class="sl-hours">)/, '{{if email}}\n<li class="sl-email">\n<span class="d-flex"> <i class="icon-mail"></i> <a href="mailto:{{:email}}">{{:email}}</a></span>\n</li>\n{{/if}}\n$1'],
        ['sl-categories', /(\{\{if description\}\})/, '{{if c_names}}\n<div class="sl-categories">\n<ul class="inner-cat-list">\n{{for categories}}\n<li class="asl-category-tag">{{if color}}<b class="asl-category-tag-dot" style="background-color:{{:color}}" aria-hidden="true"></b>{{/if}}{{:name}}</li>\n{{/for}}\n</ul>\n</div>\n{{/if}}\n$1'],
        ['{{:social_icons}}', /(<div class="sl-act-btns)/, '{{:social_icons}}\n$1']
      ],
      infobox: [
        ['mailto:', /(\{\{\/if\}\})(\s*<\/div>\s*<\/div>\s*<div class="asl-buttons)/, '$1\n{{if email}}\n<div class="pol-12">\n<div class="info-addr-inner">\n<i class="icon-mail"></i>\n<a href="mailto:{{:email}}">{{:email}}</a>\n</div>\n</div>\n{{/if}}$2']
      ]
    }
  };
  // Template 7 ships Email, Phone, Description, Categories, Social Icons and
  // Website (list) and its InfoBox contact rows commented out. The Builder's
  // copy un-comments them — in the shape the compiler understands — so they
  // can be added; until they are, compile() drops them like any absent field.
  function uncommentTemplate7(html, part) {
    html = html.replace(/<!--((?:(?!-->)[\s\S])*?(?:sl-email|sl-link|s-visit-website|info-addr)[\s\S]*?)-->/g, '$1');
    if (part === 'list') {
      html = html.replace(/\{\{if description && desc_link\}\}(<button[^>]*class="sl-link"[^>]*>[\s\S]*?<\/button>)\{\{\/if\}\}\s*\{\{if description && !desc_link\}\}<div class="sl-desc">\{\{:description\}\}<\/div>\{\{\/if\}\}/,
        '{{if description}}<div class="sl-desc">{{if desc_link}}$1{{else}}{{:description}}{{/if}}</div>{{/if}}');
    } else {
      html = html.replace(/<div class="info-addr">([\s\S]*?)<\/div>(\s*\{\{if description\}\})/, function (match, rows, after) {
        return '<div class="info-addr"><div class="sl-row">' + rows.replace(/(\{\{if [^}]+\}\})(<div class="info-addr-inner[\s\S]*?<\/div>)(\{\{\/if\}\})/g, '$1<div class="pol-12">$2</div>$3') + '</div></div>' + after;
      });
    }
    return html;
  }
  function augmentSource(source, part, template) {
    if (source && template === 'template-7' && /<!--/.test(source)) return uncommentTemplate7(source, part);
    var extras = template && extraMarkup[template] && extraMarkup[template][part];
    if (!source || !extras) return source;
    return extras.reduce(function (html, extra) {
      return html.indexOf(extra[0]) >= 0 ? html : html.replace(extra[1], extra[2]);
    }, source);
  }
  root.ASLNativeTemplate = {compile:compile, parse:parse, print:print, insertionIndex:insertionIndex, liGroups:liGroups, supportedFields:supportedFields, augmentSource:augmentSource};
})(window);
