# Halleyx Dashboard Builder

## How to run
Just open `index.html` in any modern browser. No build step required.

## Login credentials
- Email: admin@halleyx.com
- Password: Admin@123

## Project structure
```
halleyx-project/
  index.html                    # Entry point - loads all scripts in order
  src/
    styles/
      global.css                # Base styles, buttons, forms, layout
      auth.css                  # Auth page styles (login/signup/forgot)
    data/
      constants.js              # All static data: products, countries, widget defs
    utils/
      helpers.js                # Pure utility functions (chart data, kpi calc, etc)
    store/
      AppContext.js             # React context, reducer, Provider
    components/
      Icons.js                  # SVG icon component + all icon paths
      Confirm.js                # Reusable confirm dialog
      MultiSelect.js            # Multi-select dropdown
      ColorPicker.js            # Color picker with presets
      Charts.js                 # SVG chart components (Bar/Line/Area/Scatter/Pie)
      WidgetRenderer.js         # Renders any widget type based on config
      WidgetConfigPanel.js      # Side panel for configuring widgets
      UserMenu.js               # User avatar/dropdown in navbar
    pages/
      LoginPage.js              # Login form with social buttons
      SignupPage.js             # Registration with password strength
      ForgotPasswordPage.js     # Password reset flow
      OrderForm.js              # Create/Edit order modal
      OrdersPage.js             # Customer orders table page
      ConfigPage.js             # Dashboard configuration (drag-drop canvas)
      DashboardPage.js          # Main dashboard with widgets
    App.js                      # Root app with auth routing
```

## Page flow
Login -> Dashboard (default) | Customer Orders
Login -> Signup (create account) -> Login
Login -> Forgot Password -> Login
Dashboard -> Configure Dashboard -> Save -> Dashboard
