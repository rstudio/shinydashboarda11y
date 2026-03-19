# shinydashboard Accessibility Example

A minimal example Shiny app demonstrating how to fix common ARIA accessibility
issues in [`shinydashboard`](https://rstudio.github.io/shinydashboard/) applications.

> [!IMPORTANT]
> This is not a comprehensive solution, and is the result of feeding the problem into
> Posit Assistant in RStudio and seeing what it came up with. I only did brief testing
> using VoiceOver on macOS, and a quick scan with Google Lighthouse.
>
> Fixes should ultimately be made in the shinydashboard package to produce accessible HTML,
> but this provides an example of how to work around some of the current limitations. I
> opened https://github.com/rstudio/shinydashboard/issues/417.

## The problem

`shinydashboard` generates tab UI (both `tabBox` panels and the sidebar menu)
without the ARIA attributes required by the
[WAI-ARIA tab pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).
Screen readers such as SilkTide, NVDA, and VoiceOver will flag or misread these
elements because:

- `<ul class="nav nav-tabs">` has no `role="tablist"` or `aria-label`
- `<a data-toggle="tab">` has no `role="tab"`, `aria-selected`, or `aria-controls`
- `<div class="tab-pane">` has no `role="tabpanel"` or `aria-labelledby`
- The sidebar `<ul class="sidebar-menu">` is missing `role="tablist"`; its items
  behave as tabs but are exposed as plain links
- The `<li>` wrappers around tab `<a>` elements prevent `role="tab"` from being
  a direct child of `role="tablist"`, violating the ARIA ownership rule

## The fix

A small jQuery patch (`www/aria_fix.js`) is injected at page load via
`tags$head(tags$script(src = "aria_fix.js"))`. It:

1. Adds `role="tablist"` and `aria-label` to each `.nav-tabs` list
2. Adds `role="presentation"` to `<li>` wrappers, promoting the inner
   `<a role="tab">` to an effective direct child of the tablist
3. Adds `role="tab"`, `aria-selected`, `aria-controls`, and `tabindex` to
   each tab link
4. Adds `role="tabpanel"` and `aria-labelledby` to each `.tab-pane`
5. Applies the same `tablist`/`tab` pattern to the sidebar menu
6. Keeps `aria-selected` in sync as the user navigates between tabs
7. Adds `lang="en"` to the `<html>` element

The JavaScript is kept in a separate file (rather than inlined in R via
`HTML("...")`) to avoid R string-quoting conflicts with HTML attribute syntax
in comments.

## Usage

```r
# Install dependencies if needed
install.packages(c("shiny", "shinydashboard"))
```

Then open `app.R` in RStudio and click **Run App**, or:

```r
shiny::runApp()
```

## Files

| File | Description |
|---|---|
| `app.R` | Shiny UI and server |
| `www/aria_fix.js` | jQuery ARIA patch, loaded as a static asset |
