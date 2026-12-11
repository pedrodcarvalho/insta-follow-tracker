# Instagram Follow Tracker

This project includes a lightweight script for comparing your Instagram follower and following lists using the JSON files exported from Instagram.

## What the v2 script does

The script in [insta-follow-tracker-v2.js](insta-follow-tracker-v2.js) reads:

- `followers_1.json`
- `following.json`

It then:

- extracts usernames from each export
- compares the two lists
- prints the total counts
- shows who you are following that does not follow you back
- optionally reveals followers you do not follow back

## Prerequisites

- Node.js installed
- Instagram account data exported as JSON files

## How to export your Instagram data

1. Open Instagram on the web or in the app.
2. Go to your account settings.
3. Find the option to download your information / data.
4. Request a data download.
5. Download the archive and locate the files named:
   - `followers_1.json`
   - `following.json`

Place those files in the same folder as the script.

## Usage

From the project folder, run:

```bash
node insta-follow-tracker-v2.js
```

The script will print output similar to:

```bash
Total Followers: 123
Total Following: 145

=======================================
🚨 You are following 12 users who do NOT follow you back:
=======================================
user1, user2, user3
```

By default only the count of followers you do not follow back is shown. To list them too, run:

```bash
node insta-follow-tracker-v2.js --all
```

The script looks for the JSON files next to itself, so you can run it from any directory.

## Notes

- This version works with Instagram export files instead of scraping Instagram live endpoints.
- The script expects the JSON files to be named exactly `followers_1.json` and `following.json`.
- If the folder layout or export format differs, the parser may need to be adjusted.

## License

This project is licensed under the [MIT License](LICENSE).
