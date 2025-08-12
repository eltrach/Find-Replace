# Find & Replace Chrome Extension

A powerful Chrome extension that finds and replaces text inside input fields, textareas, and contenteditable elements across web pages. Perfect for developers, content creators, and anyone who needs to perform bulk text replacements on websites.

## ✨ Features

- **Smart Text Replacement**: Find and replace text across all input fields on a page
- **Multiple Input Types**: Supports text inputs, search fields, emails, URLs, textareas, and contenteditable elements
- **Advanced Options**:
  - **Regex Support**: Use regular expressions for complex pattern matching
  - **Case Insensitive**: Ignore case when searching
  - **Whole Word Matching**: Match complete words only
- **Undo Functionality**: Recover original values with the Recover button
- **Native Event Dispatch**: Properly triggers page JavaScript events so React, Vue, Angular, and other frameworks detect changes
- **Side Panel Interface**: Clean, modern UI that integrates seamlessly with Chrome

## 🚀 Installation

### Method 1: Load Unpacked Extension (Recommended for Development)

1. Download or clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `Find&Replace` folder from this repository
6. The extension icon should appear in your Chrome toolbar

### Method 2: Chrome Web Store (Future)

_Coming soon - the extension will be available on the Chrome Web Store_

## 📖 Usage

### Basic Usage

1. **Navigate** to any webpage with input fields
2. **Click** the Find & Replace extension icon in your toolbar
3. **Enter** the text you want to find in the "Find" field
4. **Enter** the replacement text in the "Replace" field
5. **Click** "Replace" to perform the replacement across all matching fields

### Advanced Options

- **Regex**: Check this box to use regular expressions in your search
- **Ignore case**: Uncheck to make searches case-sensitive
- **Match whole word**: Check to only replace complete words

### Undo Changes

- Use the **Recover** button to restore original values for fields changed during the current session
- Note: Recovery only works for the current page and session

## 🔧 How It Works

### Technical Implementation

The extension uses a content script that:

1. **Scans** the page for all editable input elements
2. **Applies** replacements using native DOM methods
3. **Dispatches** proper `input` and `change` events
4. **Maintains** a session history for undo functionality

### Supported Element Types

- `<input type="text">`
- `<input type="search">`
- `<input type="email">`
- `<input type="url">`
- `<input type="tel">`
- `<input type="number">`
- `<input>` (no type specified)
- `<textarea>`
- `[contenteditable="true"]`

### Event Handling

The extension properly triggers native browser events so that:

- React components re-render
- Vue.js reactivity systems update
- Angular change detection works
- Form validation triggers
- Custom event listeners fire

## 🎨 UI Design

The extension features a modern, dark-themed interface that:

- Integrates seamlessly with Chrome's side panel
- Uses consistent spacing and typography
- Provides clear visual feedback for all actions
- Maintains accessibility standards

## 📁 Project Structure

```
Find&Replace/
├── manifest.json          # Extension configuration
├── background.js          # Service worker for side panel
├── sidepanel.html         # Main UI interface
├── popup.css             # Styles for the interface
├── popup.js              # UI logic and messaging
├── contentScript.js       # Page interaction logic
└── README.md             # This file
```

## 🛠️ Development

### Prerequisites

- Chrome browser (version 88+ for Manifest V3)
- Basic knowledge of Chrome extension development

### Local Development

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the **Reload** button on your extension
4. Test changes on any webpage

### Building for Distribution

1. Ensure all files are properly formatted
2. Test thoroughly across different websites
3. Package the extension for Chrome Web Store submission

## 🐛 Troubleshooting

### Common Issues

**Extension doesn't work on certain sites**

- Some sites may have Content Security Policies that block content scripts
- Try refreshing the page after loading the extension

**Changes aren't detected by the page**

- The extension should trigger proper events, but some sites may have custom event handling
- Try using the browser's developer tools to verify events are firing

**Side panel doesn't open**

- Ensure the extension has the necessary permissions
- Try reloading the extension

### Debug Mode

1. Right-click the extension icon
2. Select "Inspect popup" to debug the side panel
3. Use Chrome DevTools to monitor content script execution

## 🤝 Contributing

Contributions are welcome! Please feel free to:

1. Report bugs or suggest features
2. Submit pull requests with improvements
3. Help improve documentation
4. Test on different websites and frameworks

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with modern Chrome Extension Manifest V3
- Designed for optimal user experience and performance
- Inspired by the need for better text replacement tools in web development

---

**Note**: This extension is designed for legitimate use cases like development, content editing, and productivity. Please respect website terms of service and use responsibly.
