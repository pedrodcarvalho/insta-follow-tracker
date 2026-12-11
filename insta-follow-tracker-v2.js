const fs = require('node:fs');
const path = require('node:path');

const FOLLOWERS_FILE = path.join(__dirname, 'followers_1.json');
const FOLLOWING_FILE = path.join(__dirname, 'following.json');
const SHOW_FANS = process.argv.includes('--all');
const DIVIDER = '='.repeat(39);

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf-8'));

// followers_1.json is a flat array; the username lives in string_list_data[0].value
const getFollowers = (data) =>
  data.map((item) => item.string_list_data?.[0]?.value).filter(Boolean);

// following.json wraps entries in relationships_following; the username is the title
const getFollowing = (data) =>
  data.relationships_following.map((item) => item.title).filter(Boolean);

const printSection = (title, users) => {
  console.log(`\n${DIVIDER}`);
  console.log(title);
  console.log(DIVIDER);
  console.log(users.join(', '));
};

const main = () => {
  console.log('Loading Instagram data...');

  let followers;
  let following;
  try {
    followers = getFollowers(readJson(FOLLOWERS_FILE));
    following = getFollowing(readJson(FOLLOWING_FILE));
  } catch (error) {
    console.error(
      'Could not load the Instagram export. Make sure followers_1.json and ' +
        `following.json are in ${__dirname} and are valid exports.`,
    );
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  console.log(`Total Followers: ${followers.length}`);
  console.log(`Total Following: ${following.length}`);

  const followerSet = new Set(followers);
  const followingSet = new Set(following);

  const nonFollowers = following.filter((user) => !followerSet.has(user));
  const fans = followers.filter((user) => !followingSet.has(user));

  printSection(
    `🚨 You are following ${nonFollowers.length} users who do NOT follow you back:`,
    nonFollowers,
  );

  if (SHOW_FANS) {
    printSection(
      `👻 You have ${fans.length} followers that you do NOT follow back:`,
      fans,
    );
  } else {
    console.log(
      `\n👻 ${fans.length} followers you do NOT follow back (run with --all to list them).`,
    );
  }
};

main();
