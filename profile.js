const PROFILE_PHOTO_URL = '';
const profilePhoto = document.getElementById('profile-photo');
const profilePhotoURL = safeURL(PROFILE_PHOTO_URL);
if (profilePhotoURL) {
  profilePhoto.addEventListener('load', () => { profilePhoto.hidden = false; }, {once:true});
  profilePhoto.src = profilePhotoURL;
}
