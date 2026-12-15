# SDC360 Performance Assessment 3.4: Front-End Frameworks

Patrick Gonzalez | SDC360 Web Application Development

Two applications with identical requirements, one built with **Angular** and one built with **React**:

- A text input box labeled "Message to Display"
- A button labeled "Display Message"
- A display field (`<h2>`) that starts with "Hello World"
- Clicking the button (or pressing Enter) changes the display field to the message the user entered

| | Angular (`angular-message-app`) | React (`react-message-app`) |
|---|---|---|
| Component | `src/app/app.component.ts/.html/.css` | `src/App.js` |
| State | `displayText` class property | `useState` hooks for `message` and `displayText` |
| Reading the input | Template reference variable `#messageInput` | Controlled input with `value` and `onChange` |
| Event binding | `(click)="displayMessage(messageInput.value)"` | `onClick={handleDisplayMessage}` |

## Run the Angular app
```
cd angular-message-app
npm install
ng serve --port 4201
```
Open http://localhost:4201

## Run the React app
```
cd react-message-app
npm install
npm start
```
Open http://localhost:3000 (the screenshots used port 3001 because another app was using 3000)

## Screenshots: Angular
1. When it first starts up

![Angular start](screenshot_angular_1_hello_world.png)

2. Text entered before pressing Display Message

![Angular text entered](screenshot_angular_2_text_entered.png)

3. After pressing Display Message

![Angular name displayed](screenshot_angular_3_name_displayed.png)

## Screenshots: React
1. When it first starts up

![React start](screenshot_react_1_hello_world.png)

2. Text entered before pressing Display Message

![React text entered](screenshot_react_2_text_entered.png)

3. After pressing Display Message

![React name displayed](screenshot_react_3_name_displayed.png)
