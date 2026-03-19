$(document).ready(function () {

  // ---- 1. tabBox tab lists ------------------------------------------------
  // shinydashboard omits role="tablist", role="tab", aria-selected,
  // aria-controls, and the <li> wrappers block direct tablist > tab ancestry.
  $('ul.nav-tabs.shiny-tab-input').each(function () {
    var $list = $(this);
    var label = $list.find('li.header').text().trim() || 'Tab panel';

    $list.attr('role', 'tablist');
    $list.attr('aria-label', label);

    // ARIA requires role="tab" to be a direct child of role="tablist".
    // Setting role="presentation" on each <li> removes it from the
    // accessibility tree, promoting the inner <a> to an effective direct child.
    $list.find('li:not(.header)').attr('role', 'presentation');

    $list.find('li:not(.header) > a').each(function () {
      var $tab    = $(this);
      var href    = $tab.attr('href');        // e.g. '#tab-4583-1'
      var panelId = href ? href.replace('#', '') : '';
      var tabId   = panelId ? (panelId + '-tab') : '';

      $tab.attr('role', 'tab');
      $tab.attr('id', tabId);
      $tab.attr('aria-controls', panelId);
      $tab.attr('aria-selected', $tab.closest('li').hasClass('active') ? 'true' : 'false');
      $tab.attr('tabindex',      $tab.closest('li').hasClass('active') ? '0'    : '-1');
    });
  });

  // ---- 2. tabBox tab panels -----------------------------------------------
  // Add role="tabpanel" and aria-labelledby to each .tab-pane.
  $('.tab-pane').each(function () {
    var $panel  = $(this);
    var panelId = $panel.attr('id');
    var tabId   = panelId ? (panelId + '-tab') : '';

    $panel.attr('role', 'tabpanel');
    if (tabId) $panel.attr('aria-labelledby', tabId);
  });

  // ---- 3. Sidebar menu ----------------------------------------------------
  // Sidebar links behave as tabs (content swaps, no page navigation),
  // so the list should be exposed as a tablist.
  var $sidebar = $('ul.sidebar-menu');
  $sidebar.attr('role', 'tablist');
  $sidebar.attr('aria-label', 'Dashboard navigation');

  $sidebar.find('> li').each(function () {
    var $li = $(this);
    $li.attr('role', 'presentation');   // same <li> fix as tabBox above
    var $a = $li.find('> a');
    $a.attr('role', 'tab');
    $a.attr('aria-selected', $li.hasClass('active') ? 'true' : 'false');
  });

  // ---- 4. Page language ---------------------------------------------------
  $('html').attr('lang', 'en');

  // ---- 5. Keep aria-selected in sync on interaction ----------------------
  // tabBox tabs
  $('ul.nav-tabs.shiny-tab-input').on('click', 'li:not(.header) > a', function () {
    var $clicked = $(this);
    var $list    = $clicked.closest('ul');
    $list.find('li:not(.header) > a')
      .attr('aria-selected', 'false')
      .attr('tabindex', '-1');
    $clicked.attr('aria-selected', 'true').attr('tabindex', '0');
  });

  // Sidebar tabs
  $sidebar.on('click', '> li > a', function () {
    $sidebar.find('> li > a').attr('aria-selected', 'false');
    $(this).attr('aria-selected', 'true');
  });

});
