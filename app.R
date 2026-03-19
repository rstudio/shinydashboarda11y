library(shiny)
library(shinydashboard)

# Placeholder content
overview_text    <- "<p>This dashboard provides an overview of key metrics and trends for the organization.</p>"
framework_text   <- "<p>The Core Services Framework outlines the minimum set of services and activities
  that should be available across all regions.</p>"

# ---------------------------------------------------------------------------
# UI
# ---------------------------------------------------------------------------
# ARIA patch is in www/aria_fix.js (separate file avoids R string/quote
# conflicts with the double-quoted HTML attribute names in JS comments).
# ---------------------------------------------------------------------------
ui <- dashboardPage(
  dashboardHeader(title = "My Dashboard"),

  dashboardSidebar(
    sidebarMenu(
      id = "sidebarMenu",
      menuItem("Overview", tabName = "overview", icon = icon("home")),
      menuItem("Data",     tabName = "data",     icon = icon("table"))
    )
  ),

  dashboardBody(
    tags$head(tags$script(src = "aria_fix.js")),

    tabItems(

      # ------ Overview tab --------------------------------------------------
      tabItem(
        tabName = "overview",
        tags$div(
          role = "region",
          `aria-labelledby` = "overview_heading",
          tags$h1(id = "overview_heading", "Welcome to the Dashboard!"),

          tabBox(
            title = "Overview",
            width = 12,
            id    = "overview_tab",

            tabPanel(
              "Welcome",
              fluidRow(
                box(width = 12, HTML(overview_text))
              ),
              fluidRow(
                box(
                  width = 12,
                  title = "Dashboard Navigation Tips",
                  tags$div(
                    tags$iframe(
                      src             = "https://www.example.com/navigation-video",
                      width           = "100%",
                      height          = "300",
                      style           = "border: 1px solid #464646;",
                      allowfullscreen = TRUE,
                      `aria-label`    = "Embedded Video Player",
                      title           = "Dashboard Navigation Tips Video"
                    ),
                    tags$figcaption("Video with dashboard navigation tips")
                  )
                )
              )
            ),

            tabPanel(
              "Purpose & Background",
              fluidRow(
                column(
                  width = 7,
                  box(
                    width = NULL,
                    title = "Core Services Framework",
                    HTML(framework_text),
                    tags$a(
                      href = "https://www.example.com/core-services-framework",
                      tags$figure(
                        tags$img(
                          src    = "https://www.example.com/images/framework-diagram.png",
                          alt    = "Core Services Framework diagram",
                          height = "375px"
                        ),
                        tags$figcaption("Core Services Framework")
                      )
                    )
                  )
                ),
                column(
                  width = 5,
                  box(
                    width = NULL,
                    title = "Additional Info",
                    p("Additional background content would appear here.")
                  )
                )
              )
            )
          )
        )
      ),

      # ------ Data tab ------------------------------------------------------
      tabItem(
        tabName = "data",
        tags$div(
          role = "region",
          `aria-labelledby` = "data_heading",
          tags$h2(id = "data_heading", "Data"),
          p("Data content would appear here.")
        )
      )

    )
  )
)

# ---------------------------------------------------------------------------
# Server
# ---------------------------------------------------------------------------
server <- function(input, output) {}

shinyApp(ui = ui, server = server)
