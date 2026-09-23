// Always start with a1.jpg, then randomize the rest
const allImages = [
  'img/export/img_0.png',
  'img/export/img_1.png',
  'img/export/img_2.png',
  'img/export/img_3.png',
  'img/export/img_4.png',
  'img/export/img_5.png',
  'img/export/img_6.png',
  'img/export/img_7.png',
  'img/export/img_8.png',
  'img/export/img_9.png',
  'img/export/img_10.png',
  'img/export/img_11.png',
  'img/export/img_12.png',
  'img/export/img_13.png',
  'img/export/img_14.png',
  'img/export/img_15.png',
  'img/export/img_16.png',
  'img/export/img_17.png',
  'img/export/img_18.png',
  'img/export/img_19.png',
  'img/export/img_20.png',
  'img/export/img_21.png',
  'img/export/img_22.png',
  'img/export/img_23.png',
  'img/export/img_24.png',
  'img/export/img_25.png',
  'img/export/img_26.png',
  'img/export/img_27.png',
  'img/export/img_28.png',
  'img/export/img_29.png',
  'img/export/img_30.png',
  'img/export/img_31.png',
  'img/export/img_32.png',
  'img/export/img_33.png',
  'img/export/img_34.png',
  'img/export/img_35.png',
  'img/export/img_36.png',
  'img/export/img_37.png',
  'img/export/img_38.png',
  'img/export/img_39.png',
  'img/export/img_40.png',
  'img/export/img_41.png',
  'img/export/img_42.png',
  'img/export/img_43.png',
  'img/export/img_44.png',
  'img/export/img_45.png',
  'img/export/img_46.png',
  'img/export/img_47.png',
  'img/export/img_48.png',
  'img/export/img_49.png',
  'img/export/img_50.png',
  'img/export/img_51.png',
  'img/export/img_52.png',
  'img/export/img_53.png',
  'img/export/img_54.png',
  'img/export/img_55.png',
  'img/export/img_56.png',
  'img/export/img_57.png',
  'img/export/img_58.png',
  'img/export/img_59.png',
  'img/export/img_60.png',
  'img/export/img_61.png',
  'img/export/img_62.png',
  'img/export/img_63.png',
  'img/export/img_64.png',
  'img/export/img_65.png',
  'img/export/img_66.png',
  'img/export/img_67.png',
  'img/export/img_68.png',
  'img/export/img_69.png',
  'img/export/img_70.png',
  'img/export/img_71.png',
  'img/export/img_72.png',
  'img/export/img_73.png',
  'img/export/img_74.png',
  'img/export/img_75.png',
  'img/export/img_76.png',
  'img/export/img_77.png',
  'img/export/img_78.png',
  'img/export/img_79.png',
  'img/export/img_80.png',
  'img/export/img_81.png',
  'img/export/img_82.png',
  'img/export/img_83.png',
  'img/export/img_84.png',
  'img/export/img_85.png',
  'img/export/img_86.png',
  'img/export/img_87.png',
  'img/export/img_88.png',
  'img/export/img_89.png',
  'img/export/img_90.png',
  'img/export/img_91.png',
  'img/export/img_93.png',
  'img/export/img_94.png',
  'img/export/img_95.png',
  'img/export/img_96.png',
  'img/export/img_98.png',
  'img/export/img_99.png',
  'img/export/img_100.png',
  'img/export/img_101.png',
  'img/export/img_102.png',
  'img/export/img_103.png',
  'img/export/img_104.png',
  'img/export/img_105.png',
  'img/export/img_106.png',
  'img/export/img_107.png',
  'img/export/img_108.png',
  'img/export/img_109.png',
  'img/export/img_110.png',
  'img/export/img_111.png',
  'img/export/img_112.png',
  'img/export/img_113.png',
  'img/export/img_114.png',
  'img/export/img_115.png',
  'img/export/img_116.png',
  'img/export/img_117.png',
  'img/export/img_118.png',
  'img/export/img_119.png',
  'img/export/img_120.png',
  'img/export/img_121.png',
  'img/export/img_122.png',
  'img/export/img_123.png',
  'img/export/img_124.png',
  'img/export/img_125.png',
  'img/export/img_126.png',
  'img/export/img_127.png',
  'img/export/img_128.png',
  'img/export/img_129.png',
  'img/export/img_130.png',
  'img/export/img_131.png',
  'img/export/img_132.png',
  'img/export/img_133.png',
  'img/export/img_134.png',
  'img/export/img_135.png',
  'img/export/img_136.png',
  'img/export/img_137.png',
  'img/export/img_138.png',
  'img/export/img_139.png',
  'img/export/img_140.png',
  'img/export/img_141.png',
  'img/export/img_142.png',
  'img/export/img_143.png',
  'img/export/img_144.png',
  'img/export/img_145.png',
  'img/export/img_146.png',
  'img/export/img_147.png',
  'img/export/img_148.png',
  'img/export/img_149.png',
  'img/export/img_150.png',
  'img/export/img_151.png',
  'img/export/img_152.png',
  'img/export/img_153.png',
  'img/export/img_154.png',
  'img/export/img_155.png',
  'img/export/img_156.png',
  'img/export/img_157.png',
  'img/export/img_158.png',
  'img/export/img_159.png',
  'img/export/img_160.png',
  'img/export/img_161.png',
  'img/export/img_162.png',
  'img/export/img_163.png',
  'img/export/img_164.png',
  'img/export/img_165.png',
  'img/export/img_166.png',
  'img/export/img_167.png',
  'img/export/img_168.png',
  'img/export/img_169.png',
  'img/export/img_170.png',
  'img/export/img_171.png',
  'img/export/img_172.png',
  'img/export/img_173.png',
  'img/export/img_174.png',
  'img/export/img_175.png',
  'img/export/img_176.png',
  'img/export/img_177.png',
  'img/export/img_178.png',
  'img/export/img_179.png',
  'img/export/img_180.png',
  'img/export/img_181.png',
  'img/export/img_182.png',
  'img/export/img_183.png',
  'img/export/img_184.png',
  'img/export/img_185.png',
  'img/export/img_186.png',
  'img/export/img_187.png',
  'img/export/img_188.png',
  'img/export/img_189.png',
  'img/export/img_190.png',
  'img/export/img_191.png',
  'img/export/img_192.png',
  'img/export/img_193.png',
  'img/export/img_194.png'
];

// Shuffle the rest
allImages.sort(() => Math.random() - 0.5);

// Final ordered list: a1 first, rest randomized
const images = ['img/export/img_96.png', ...allImages];

let currentIndex = 0;
let autoChangeInterval;

// Function to show next image
function showNextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  document.getElementById('galleryImage').src = images[currentIndex];
}

// Function to show previous image
function showPreviousImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  document.getElementById('galleryImage').src = images[currentIndex];
}

// Pause auto-advance when tab is hidden to avoid polluting GA4 with idle events
document.addEventListener('visibilitychange', function() {
  if (document.visibilityState === 'hidden') {
    clearInterval(autoChangeInterval);
  } else if (document.visibilityState === 'visible') {
    startAutoChange();
  }
});

// Function to start automatic image change (always clears previous)
function startAutoChange() {
  clearInterval(autoChangeInterval);
  // Only run when the tab is actually visible
  if (document.visibilityState !== 'visible') return;
  autoChangeInterval = setInterval(function() {
    showNextImage();
    gtag('event', 'gallery_auto_advance', {
      image_index: currentIndex,
      image_src: images[currentIndex]
    });
  }, 6000); // 6 seconds
}

// Add event listener for click on the image
document.querySelector('.image_gallery_click').addEventListener('click', function(event) {

  const screenWidth = window.innerWidth;
  const clickX = event.clientX;

  if (clickX < screenWidth / 2) {
    // Clicked on the left side
    showPreviousImage();
    gtag('event', 'gallery_navigate', {
      direction: 'previous',
      image_index: currentIndex,
      image_src: images[currentIndex]
    });
  } else {
    // Clicked on the right side
    showNextImage();
    gtag('event', 'gallery_navigate', {
      direction: 'next',
      image_index: currentIndex,
      image_src: images[currentIndex]
    });
  }

  // Reset the auto-change timer when user clicks
  clearInterval(autoChangeInterval);
  startAutoChange();
});

document.querySelector('.image_gallery_click').addEventListener('mousemove', function(event) {
  const screenWidth = window.innerWidth;
  const clickX = event.clientX;

  if (clickX < screenWidth / 2) {
    this.style.cursor = 'w-resize';
  } else {
    this.style.cursor = 'e-resize';
  }
});


// Function to toggle grid view
function toggleGridView() {
  const gridView = document.getElementById('gridView');
  const imageGallery = document.querySelector('.image_gallery_click');
  const galleryLinks = document.querySelectorAll('#galleryLink, #galleryLink2');

  if (gridView.style.display === 'none' || gridView.style.display === '') {
    // Populate the grid view with images
    gridView.innerHTML = ''; // Clear any existing images
    images.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = src.split('/').pop().split('.')[0];
      img.addEventListener('click', function() {
        // Navigate slideshow to the selected image
        currentIndex = index;
        gtag('event', 'grid_image_click', {
          image_index: index,
          image_src: src
        });
      });
      gridView.appendChild(img);
    });

    // Track scroll depth inside the grid view at 25%, 50%, 75%, 100%
    var scrollDepthsFired = {};
    gridView.addEventListener('scroll', function() {
      var scrollTop = gridView.scrollTop;
      var scrollHeight = gridView.scrollHeight - gridView.clientHeight;
      if (scrollHeight <= 0) return;
      var pct = Math.round((scrollTop / scrollHeight) * 100);
      [25, 50, 75, 100].forEach(function(threshold) {
        if (pct >= threshold && !scrollDepthsFired[threshold]) {
          scrollDepthsFired[threshold] = true;
          gtag('event', 'grid_scroll_depth', { percent: threshold });
        }
      });
    });

    gridView.style.display = 'grid';
    imageGallery.style.display = 'none';

    // Scroll to grid view
    gridView.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Update link text
    galleryLinks.forEach(link => link.textContent = 'Slideshow');

    // Stop automatic image change when in grid view
    clearInterval(autoChangeInterval);

    gtag('event', 'view_mode_change', { mode: 'grid' });
  } else {
    gridView.style.display = 'none';
    imageGallery.style.display = 'flex';

    // Update link text
    galleryLinks.forEach(link => link.textContent = 'Gallery');

    // Restart automatic image change when in slideshow view
    startAutoChange();

    gtag('event', 'view_mode_change', { mode: 'slideshow' });
  }
}

// Add event listeners for the gallery links
const galleryLinks = document.querySelectorAll('#galleryLink, #galleryLink2');
galleryLinks.forEach(link => {
  link.addEventListener('click', function(event) {
    event.preventDefault();
    toggleGridView();
  });
});

// Start the automatic image change when the page loads
startAutoChange();
