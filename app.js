
const videoInput = document.getElementById('videoInput');

function toggleSettings(){
  document.getElementById('settings').classList.toggle('open');
}

function toggleLogo(){
  const brand = document.querySelector('.brand');
  brand.classList.toggle('hidden');
  document.getElementById('logoButton').textContent =
    brand.classList.contains('hidden') ? 'Show logo' : 'Hide logo';
}

function activateButton(ids, selected){
  ids.forEach(id =>
    document.getElementById(id).classList.remove('active')
  );
  document.getElementById(selected).classList.add('active');
}

function setLayout(layout){
  document.body.classList.remove('stacked');

  if(layout === 'stack'){
    document.body.classList.add('stacked');
  }

  activateButton(
    ['autoBtn','sideBtn','stackBtn'],
    layout === 'auto' ? 'autoBtn' :
    layout === 'side' ? 'sideBtn' : 'stackBtn'
  );
}

function setShow(show){
  document.body.classList.remove('kick-only','yt-only');

  if(show === 'kick') document.body.classList.add('kick-only');
  if(show === 'yt') document.body.classList.add('yt-only');

  activateButton(
    ['bothBtn','kickBtn','ytBtn'],
    show === 'both' ? 'bothBtn' :
    show === 'kick' ? 'kickBtn' : 'ytBtn'
  );
}

function setNumbers(mode){
  const separate = mode === 'separate';

  document.getElementById('ytStats').classList.toggle('hidden',!separate);
  document.getElementById('combinedStat').classList.toggle('hidden',separate);

  activateButton(
    ['combinedBtn','separateBtn'],
    separate ? 'separateBtn' : 'combinedBtn'
  );
}

function getVideoId(value){
  value = value.trim();
  if(!value) return '';

  try{
    const url = new URL(value);

    if(url.hostname.includes('youtu.be')){
      return url.pathname.slice(1);
    }

    return url.searchParams.get('v') ||
      url.pathname.split('/').filter(Boolean).pop();
  }catch(e){
    return value;
  }
}

function saveSettings(){
  const title = document.getElementById('titleInput').value.trim();
  const videoId = getVideoId(videoInput.value);

  if(title){
    document.getElementById('streamTitle').textContent = title;
    document.title = title;
    localStorage.setItem('mpgTitle',title);
  }

  localStorage.setItem('mpgVideo',videoId);
  loadYoutubeChat(videoId);

  document.getElementById('settings').classList.remove('open');
}

function loadYoutubeChat(videoId){
  const area = document.getElementById('youtubeChat');

  if(!videoId){
    area.className = 'chat-placeholder';
    area.innerHTML =
      '<strong>YouTube live chat</strong>' +
      '<span>Add your current live video ID in Customize dashboard.</span>' +
      '<a href="https://www.youtube.com/@madhupennemgaming" target="_blank">Open YouTube channel</a>';
    return;
  }

  const domain = location.hostname;
  const url =
    'https://www.youtube.com/live_chat?v=' +
    encodeURIComponent(videoId) +
    '&embed_domain=' +
    encodeURIComponent(domain);

  area.className = '';
  area.innerHTML = '';

  const frame = document.createElement('iframe');
  frame.className = 'chat-frame';
  frame.src = url;
  frame.title = 'YouTube live chat';
  frame.allowFullscreen = true;

  area.appendChild(frame);
}

function reloadChat(type){
  if(type === 'youtube'){
    loadYoutubeChat(localStorage.getItem('mpgVideo') || '');
  }else{
    window.open(
      'https://kick.com/madhupennemgaming',
      '_blank'
    );
  }
}

function loadSavedSettings(){
  const title = localStorage.getItem('mpgTitle');
  const video = localStorage.getItem('mpgVideo');

  if(title){
    document.getElementById('titleInput').value = title;
    document.getElementById('streamTitle').textContent = title;
    document.title = title;
  }

  if(video){
    videoInput.value = video;
    loadYoutubeChat(video);
  }
}

loadSavedSettings();
setNumbers('separate');
