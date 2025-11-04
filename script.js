const videoContainer = document.getElementById('video-container');

const videos = [
  {
    title: "M4 Tech DairyMilk Bajji | Valentines Day Special | M4 Tech |",
    channel: "M4TECH",
    thumbnail: "https://i.ytimg.com/vi/XjDJiZs-hjs/hq720.jpg"
  },
  {
    title: "Chilli Garlic Fried Chicken | Cooking and Eating in Village |",
    channel: "Village Cooking Channel",
    thumbnail: "https://i.ytimg.com/vi/3UPVfQ3qQCE/maxresdefault.jpg"
  },
  {
    title: "Build a Responsive Website Using HTML & CSS",
    channel: "Traversy Media",
    thumbnail: "https://i.ytimg.com/vi/UB1O30fR-EE/hqdefault.jpg"
  },
  {
    title: "Sunday Live with Shazzam",
    channel: "Life of Shazzam",
    thumbnail: "https://i.ytimg.com/vi/aFpifsIr-4M/sddefault.jpg"
  },
  {
    title: "Oru Thekkan Prenayakadha | Malayalam Short Film",
    channel: "MUSIC247",
    thumbnail: "https://i.ytimg.com/vi/qAeiegB0tZQ/maxresdefault.jpg"
  },
  {
    title: "Valampiri shanku | New Malayalam Comedy Thriller Movie |",
    channel: "Malayalam Movie",
    thumbnail: "https://i.ytimg.com/vi/JFVICSFxN14/hq720.jpg"
  },
  {
    title: "Ranjithame - Varisu(Tamil) | vijay | Rashmika |",
    channel: "Tamil Music",
    thumbnail: "https://i.ytimg.com/vi/unQlCp-lL6I/maxresdefault.jpg"
  },
  {
    title: "Bahubali the Epic Release 2 | Prabhas,Rana |",
    channel: "New Release Movies",
    thumbnail: "https://i.ytimg.com/vi/QlMsCoo4E5g/hq720.jpg"
  },
  {
    title: "Ajagajantharam | Malayalam Full Movie | Antony Varghese |",
    channel: "",
    thumbnail: "https://i.ytimg.com/vi/Yv9tYU4JpRI/hq720.jpg"
  },
  {
    title: "Eating only Mini Food for 24 hours | Food challenge | ",
    channel: "LearnwithPARI",
    thumbnail: "https://i.ytimg.com/vi/VQvNOFknX3k/mqdefault.jpg"
  },
  {
    title: "",
    channel: "Brototype Malayalam",
    thumbnail: "https://i.ytimg.com/vi/_uQrJ0TkZlc/hqdefault.jpg"
  },
  {
    title: "Malayalam Cartoon with Stories",
    channel: "Manjadi Cartoons",
    thumbnail: "https://i.ytimg.com/vi/GlRY7621d5Y/hq720.jpg"
  },
  {
    title: "Lunch Recipe Malayalam | Kerala Food |",
    channel: "Food N Travel Malayalam",
    thumbnail: "https://i.ytimg.com/vi/ZNxsLx9T37U/hq720.jpg"
  },
  {
    title: "Finding the presence of water in Mars",
    channel: "Space scientist",
    thumbnail: "https://i.ytimg.com/vi/sX1Y2JMK6g8/hqdefault.jpg"
  },
  {
    title: "English Vocabulary: 200 Foods and Drinks Vocabulary",
    channel: "Foods vocabulary",
    thumbnail: "https://i.ytimg.com/vi/6INSITGOhAg/hq720.jpg"
  },
  {
    title: "9 Simple and Useful Gadgets from Amazon",
    channel: "Mr Perfect Tech",
    thumbnail: "https://i.ytimg.com/vi/5eLWIBji07o/maxresdefault.jpg"
  }

];

videos.forEach(video => {
  const videoCard = document.createElement('div');
  videoCard.classList.add('video-card');

  videoCard.innerHTML = `
    <img class="thumbnail" src="${video.thumbnail}" alt="${video.title}">
    <div class="video-info">
      <div class="video-title">${video.title}</div>
      <div class="video-channel">${video.channel}</div>
    </div>
  `;

  videoContainer.appendChild(videoCard);
});