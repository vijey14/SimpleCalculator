# Simple Calculator

A lightweight web-based calculator application built with HTML, CSS, and JavaScript. Perform basic arithmetic operations with an intuitive user interface.

## Features

- **Addition**: Add two numbers together
- **Subtraction**: Subtract the second number from the first
- **Multiplication**: Multiply two numbers
- **Division**: Divide the first number by the second with zero-division error handling
- **Responsive Design**: Clean, centered layout with hover effects on buttons
- **Error Handling**: Prevents division by zero errors

## Project Structure

```
simple-cal/
├── index.html      # HTML structure and layout
├── script.js       # JavaScript logic for calculations
├── style.css       # CSS styling and appearance
└── README.md       # Project documentation
```

## How to Use

1. Open `index.html` in a web browser
2. Enter the first number in the "Enter first number" field
3. Enter the second number in the "Enter second number" field
4. Click one of the operation buttons:
   - **Add** - Addition
   - **Sub** - Subtraction
   - **Mul** - Multiplication
   - **Div** - Division
5. The result will be displayed below the buttons

## Technologies Used

- **HTML5** - Structure and layout
- **CSS3** - Styling and responsive design
- **JavaScript (Vanilla)** - Calculation logic and DOM manipulation

## Features Details

### Calculation Engine
- Uses a `calculate()` function that accepts an operator parameter
- Converts input values to numbers for accurate calculations
- Rounds results to 2 decimal places
- Handles division by zero with an error message

### User Interface
- Aqua background with centered layout
- Wheat-colored headers for calculator title and result display
- Light green input fields for number entry
- Gray buttons with hover effect (turns darker on mouse over)
- Responsive button grid layout

## Browser Compatibility

Works in all modern browsers that support:
- HTML5
- CSS3 (Flexbox)
- ES6 JavaScript

## Future Enhancements

- Add decimal point handling for more precise calculations
- Include additional operations (modulo, exponentiation)
- Add clear/reset button
- Add calculation history
- Implement keyboard support for number entry
- Improve mobile responsiveness
