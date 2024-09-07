# Instagram Follower Tracker

This app is designed to help you track your Instagram followers and following lists. It allows you to find out who you are following that isn't following you back and vice versa.

## Features

- Fetches your followers and following lists from Instagram.
- Identifies users who:
  - Are not following you back.
  - You are not following back.

## Prerequisites

To use this script, you will need:

- Node.js installed on your machine.
- An active internet connection.
- A valid Instagram account username.

## Installation

1. Clone the repository or download the script file.
2. Open a terminal and navigate to the folder where the script is located.
3. Install the required dependencies by running:

```bash
npm install
```

4. Ensure the script has permissions to run in your terminal.

## Usage

1. Open the script file and locate the following line:

```javascript
const targetUsername = 'your_target_username';
```

2. Replace `'your_target_username'` with the Instagram username you want to track (e.g., `const targetUsername = 'your_username';`).

3. Run the script using Node.js or directly in a web browser (Note: for both methods, you need to be logged into your Instagram account in the browser):

```bash
node insta-follow-tracker.js
```

4. The script will start by fetching data for the specified user and display the list of users you are following and those following you.

5. It will then filter and show:

   - A list of people who **are not following you back**.
   - A list of people you **are not following back**.

6. The script will output the number of users you are following that are not following you back and the number of users you have that you are not following back.

```bash
You are following X users that are not following you back.
You have Y followers that you are not following back.
```

## Notes

- The Instagram API used in this script is subject to change. The query hash used for fetching followers and followings might need updating.
- This script uses public Instagram endpoints, so it's recommended not to abuse it to avoid being rate-limited by Instagram.

## Error Handling

If there are issues fetching data from Instagram or processing it, the script will log an error message in the terminal:

```bash
Error: <error_message>
```

## License

This project is licensed under the [MIT License](LICENSE).
