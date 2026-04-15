

## Stock Price Feature
The stock price component allows users to view current stock prices dynamically. This feature is integrated into the right block and is configurable to display various stock details, including:

Title and Description: The title of the stock (e.g., "HDFC Bank Limited") and its description can be easily set through AEM.
Stock Price Information: Displays real-time information such as the current price, previous close, opening price, closing price, VWAP, high, low, and adjusted price.
Dynamic Images: Each stock entry can include an associated image to enhance visual engagement.
Call-to-Action Buttons: Interactive buttons are provided for users to take further actions, like exploring more details or investing.
Developers can add titles, images, and buttons associated with specific stocks, enhancing user engagement with the latest market data.

Usage
To use this component in your AEM project, follow these steps:

Component Installation: Ensure that the component code is properly installed in your AEM project. You can integrate it into your project either manually or through a package installation.

Component Inclusion: Once the component is installed, you can include it in your AEM pages by dragging and dropping it from the component browser to the desired location on the page.

Content Configuration: Customize the content of the component by editing the associated AEM content nodes. You can add or remove banking options, update text content, and configure interactive elements such as buttons and links. For the stock price feature, you can set the title and image, along with relevant buttons for actions like "View More" or "Invest Now."

Styling: Customize the component's appearance and layout by applying CSS styles to the component's classes and IDs. This can be done either directly through AEM's style system or by linking external CSS files.

## Component Structure
HTML Structure: The component is structured using HTML5 elements, with dynamic content populated using AEM's Sightly templating language. The stock price feature is implemented with a clean and functional HTML structure for easy integration.

1 CSS Styling: The component's styling is defined using CSS classes and IDs, allowing for easy customization and integration into different AEM projects.

2 JavaScript Interactivity: The component includes JavaScript attributes for interactive animations and dynamic content loading using the AOS (Animate On Scroll) library.