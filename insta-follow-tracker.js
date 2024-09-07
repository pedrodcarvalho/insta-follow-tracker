const targetUsername = 'your_target_username'; // Change this to the username you want to track

let followers = [];
let followings = [];
let notFollowingBack = [];
let notFollowedBack = [];

(async () => {
  try {
    console.log(`Fetching data for ${targetUsername}...`);

    // Fetch user ID by username
    const fetchUserId = async (username) => {
      const searchResponse = await fetch(`https://www.instagram.com/web/search/topsearch/?query=${username}`);
      const searchData = await searchResponse.json();
      return searchData.users.find((user) => user.user.username === username).user.pk;
    };

    // Fetch either followers or following users
    const fetchConnections = async (userId, queryHash, connectionType) => {
      let connections = [];
      let endCursor = null;
      let hasNextPage = true;

      while (hasNextPage) {
        const response = await fetch(
          `https://www.instagram.com/graphql/query/?query_hash=${queryHash}&variables=` +
            encodeURIComponent(
              JSON.stringify({
                id: userId,
                include_reel: true,
                fetch_mutual: true,
                first: 50,
                after: endCursor,
              })
            )
        );
        const data = await response.json();
        const { page_info, edges } = data.data.user[connectionType];

        connections = connections.concat(
          edges.map(({ node }) => ({
            username: node.username,
            fullName: node.full_name,
          }))
        );
        hasNextPage = page_info.has_next_page;
        endCursor = page_info.end_cursor;
      }

      return connections;
    };

    // Fetch the user data
    const userId = await fetchUserId(targetUsername);
    followers = await fetchConnections(userId, 'c76146de99bb02f6415203be841dd25a', 'edge_followed_by');
    followings = await fetchConnections(userId, 'd04b0a864b4b54837c0d870b0e77e076', 'edge_follow');

    console.log({ followers, followings });

    // Compare followers and followings
    const findDifference = (listA, listB) => listA.filter(({ username }) => !listB.some((user) => user.username === username));

    notFollowingBack = findDifference(followings, followers);
    notFollowedBack = findDifference(followers, followings);

    console.log({ notFollowingBack, notFollowedBack });

    // Output results
    console.log(`You are following ${notFollowingBack.length} users who are not following you back.`);
    console.log(`You have ${notFollowedBack.length} followers that you are not following back.`);
  } catch (error) {
    console.error('Error:', error);
  }
})();
