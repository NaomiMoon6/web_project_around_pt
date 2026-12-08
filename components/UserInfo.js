export class UserInfo {
  constructor({ nameSelector, descSelector, imgSelector }) {
    this._nameElement = document.querySelector(nameSelector);
    this._descElement = document.querySelector(descSelector);
    this._imgElement = document.querySelector(imgSelector);
  }

  getUserInfo() {
    return {
      name: this._nameElement ? this._nameElement.textContent : "",
      desc: this._descElement ? this._descElement.textContent : "",
      img: this._imgElement ? this._imgElement.src : "",
    };
  }

  setUserInfo({ name, desc, img } = {}) {
    if (name !== undefined && this._nameElement) {
      this._nameElement.textContent = name;
    }
    if (desc !== undefined && this._descElement) {
      this._descElement.textContent = desc;
    }
    if (img !== undefined && this._imgElement) {
      this._imgElement.src = img;
    }
  }

  setImg(img) {
    this._imgElement.src = img;
  }
}