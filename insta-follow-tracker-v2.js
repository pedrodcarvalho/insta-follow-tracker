const fs = require('fs');

try {
  console.log('Loading Instagram data...');

  // Read the JSON files exported from Instagram
  const followersRaw = fs.readFileSync('./followers_1.json', 'utf-8');
  const followingRaw = fs.readFileSync('./following.json', 'utf-8');

  const followersData = JSON.parse(followersRaw);
  const followingData = JSON.parse(followingRaw);

  // Instagram nests the username inside string_list_data[0].value
  const extractUsernames = (data, isFollowingList = false) => {
    const list = [];
    // The following.json wraps data in a relationships_following array
    const arrayData = isFollowingList ? data.relationships_following : data;

    arrayData.forEach((item) => {
      const username = isFollowingList
        ? item.title
        : item.string_list_data?.[0]?.value;

      if (username) {
        list.push(username);
      }
    });
    return list;
  };

  const followers = extractUsernames(followersData, false);
  const following = extractUsernames(followingData, true);

  console.log(`Total Followers: ${followers.length}`);
  console.log(`Total Following: ${following.length}`);

  // Find the differences
  const notFollowingBack = following.filter((user) => !followers.includes(user));
  const notFollowedBack = followers.filter((user) => !following.includes(user));

  // Output results
  console.log('\n=======================================');
  console.log(`🚨 You are following ${notFollowingBack.length} users who do NOT follow you back:`);
  console.log('=======================================');
  console.log(notFollowingBack.join(', ')); // Prints the list of usernames

  console.log('\n=======================================');
  console.log(`👻 You have ${notFollowedBack.length} followers that you do NOT follow back:`);
  console.log('=======================================');
  // console.log(notFollowedBack.join(', ')); // Uncomment to print this list too
} catch (error) {
  console.error("Error reading files. Ensure 'followers_1.json' and 'following.json' are in the same folder as this script.");
  console.error(error.message);
}
