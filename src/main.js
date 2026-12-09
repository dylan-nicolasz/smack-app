import './style.css';
import PostService from './js/services/PostService.js';
import UserService from './js/services/UserService.js';
import ContentPlanner from './js/modules/ContentPlanner.js';

const postService = new PostService();
const userService = new UserService();
const contentPlanner = new ContentPlanner();

function displayPosts(posts) {
  const topContent = document.querySelector('#top-content');
  const contentPosts = document.querySelector('#content-posts');

  topContent.innerHTML = '';
  contentPosts.innerHTML = '';

  posts.slice(0, 3).forEach((post) => {
    const postCard = document.createElement('article');
    postCard.classList.add('post-card');

    postCard.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <span>Post ID: ${post.id}</span>
    `;

    topContent.appendChild(postCard);
  });


  posts.forEach((post) => {
    const postCard = document.createElement('article');
    postCard.classList.add('post-card');

    postCard.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <div class="post-statistics">
        <span>Likes: ${post.reactions.likes}</span>
        <span>Dislikes: ${post.reactions.dislikes}</span>
        <span>Views: ${post.views}</span>
      </div>
      <span>Post ID: ${post.id}</span>
    `;

    contentPosts.appendChild(postCard);
  });
}


function displayStatistics(posts) {
  const totalPosts = posts.length;
  const totalDislikes = posts.reduce((total, post) => {
    return total + post.reactions.dislikes;
  }, 0);

  const totalViews = posts.reduce((total, post) => {
    return total + post.views;
  }, 0);

  const totalLikes = posts.reduce((total, post) => {
    return total + post.reactions.likes;
  }, 0);

  document.querySelector('#total-posts').textContent = totalPosts;
  document.querySelector('#total-likes').textContent = totalLikes;
  document.querySelector('#total-dislikes').textContent = totalDislikes;
  document.querySelector('#total-views').textContent = totalViews;
}



function displayChart(posts) {
  const dashboardChart = document.querySelector('#performance-chart');
  const analyticsChart = document.querySelector('#analytics-chart');

  const charts = [dashboardChart, analyticsChart];

  const maxLikes = Math.max(
    ...posts.map((post) => post.reactions.likes)
  );

  charts.forEach((chart) => {
    chart.innerHTML = '';

    posts.slice(0, 7).forEach((post) => {
      const bar = document.createElement('div');
      bar.classList.add('chart-bar');

      const height = (post.reactions.likes / maxLikes) * 100;

      bar.innerHTML = `
        <div class="bar" style="height: ${height}%"></div>
        <span>${post.id}</span>
      `;

      chart.appendChild(bar);
    });
  });
}



function displayUser(user) {
  const profile = document.querySelector('.profile');
  const profileDetails = document.querySelector('#profile-details');

  // Display the profile in the top header
  profile.innerHTML = `
    <img src="${user.picture.thumbnail}" alt="Profile picture">
    <p>${user.name.first} ${user.name.last}</p>
  `;

  // Display the complete profile information
  profileDetails.innerHTML = `
    <div class="profile-information">
      <img src="${user.picture.large}" alt="Profile picture">
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>Email: ${user.email}</p>
      <p>Phone: ${user.phone}</p>
      <p>Country: ${user.location.country}</p>
    </div>
  `;
}


function displayPlans() {
  const plannedPosts = document.querySelector('#planned-posts');
  const plans = contentPlanner.getPlans();

  plannedPosts.innerHTML = '';

  plans.forEach((plan) => {
    const planCard = document.createElement('article');
    planCard.classList.add('planned-post');

    const idea = document.createElement('h3');
    idea.textContent = plan.idea;

    const date = document.createElement('p');
    date.textContent = `Publication date: ${plan.date}`;

    const deleteButton = document.createElement('button');
    deleteButton.classList.add('delete-plan');
    deleteButton.textContent = 'Delete';

    planCard.appendChild(idea);
    planCard.appendChild(date);
    planCard.appendChild(deleteButton);

    plannedPosts.appendChild(planCard);

    deleteButton.addEventListener('click', () => {
      contentPlanner.removePlan(plan.id);
      displayPlans();
    });
  });
}


function setupPlanner() {
  const ideaInput = document.querySelector('#post-idea');
  const dateInput = document.querySelector('#post-date');
  const addButton = document.querySelector('#add-plan');

  addButton.addEventListener('click', () => {
    const idea = ideaInput.value.trim();
    const date = dateInput.value;

    if (!idea || !date) {
      alert('Please enter a content idea and publication date.');
      return;
    }

    contentPlanner.addPlan(idea, date);

    ideaInput.value = '';
    dateInput.value = '';

    displayPlans();
  });

  displayPlans();
}

async function loadUser() {
  try {
    const user = await userService.getUser();

    displayUser(user);
  } catch (error) {
    console.error('Error loading user:', error);
  }
}

loadUser();



async function loadPosts() {
  try {
    const posts = await postService.getPosts();

    displayPosts(posts);
    displayStatistics(posts);
    displayChart(posts);
  } catch (error) {
    console.error('Error loading posts:', error);
  }
}




function setupNavigation() {
  const navigationLinks = document.querySelectorAll('.navigation a');
  const sections = document.querySelectorAll('.page-section');

  navigationLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();

      const sectionId = link.getAttribute('href').replace('#', '');

      sections.forEach((section) => {
        section.classList.remove('active');
      });

      navigationLinks.forEach((navLink) => {
        navLink.classList.remove('active');
      });

      document.querySelector(`#${sectionId}`).classList.add('active');
      link.classList.add('active');
    });
  });
}

loadPosts();
setupPlanner();
setupNavigation();