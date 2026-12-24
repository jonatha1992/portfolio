try {
  const theme = localStorage.getItem('jc-portfolio-theme')
  if (theme === 'light' || theme === 'dark') {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="color-scheme"]').content = theme
    document.querySelector('meta[name="theme-color"]').media = theme === 'dark' ? 'all' : 'not all'
  }
} catch (error) {
  console.warn('Could not read portfolio theme preference', error)
}
