const Router = {
  currentView: 'home',
  currentPost: null,

  navigateTo(view, post = null) {
    this.currentView = view;
    this.currentPost = post;
    this.render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  render() {
    const main = document.getElementById('main-content');
    main.style.opacity = '0';
    main.style.transform = 'translateY(12px)';

    setTimeout(() => {
      if (this.currentView === 'home') {
        App.renderHome();
      } else if (this.currentView === 'article') {
        App.renderArticle(this.currentPost);
      }

      main.style.transition = 'opacity 0.45s ease-out, transform 0.45s ease-out';
      main.style.opacity = '1';
      main.style.transform = 'translateY(0)';
    }, 200);
  }
};