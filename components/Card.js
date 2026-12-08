export class Card {
  constructor(data, cardSelector, userId, handleCardClick, handleLikeClick, handleDeleteClick) {
    this._id = data._id;
    this._name = data.name;
    this._link = data.link;
    this._isLiked = data.isLiked;
    this._ownerId = data.owner;
    this._userId = userId;
    this._cardSelector = cardSelector;
    this._handleCardClick = handleCardClick;
    this._handleLikeClick = handleLikeClick;
    this._handleDeleteClick = handleDeleteClick;
  }

  _getTemplate() {
    return document
      .querySelector(this._cardSelector)
      .content
      .querySelector(".card")
      .cloneNode(true);
  }

  _setEventListeners() {
    this._likeButton.addEventListener("click", () => this._handleLikeClick(this));
    this._deleteButton.addEventListener("click", () => this._handleDeleteClick(this));
    this._cardImage.addEventListener("click", () => this._handleCardClick(this._name, this._link));
  }

  _handleLikeIcon() {
    this._likeButton.classList.toggle("card__like-button_is-active", this._isLiked);
  }

  getId() {
    return this._id;
  }

  getLiked() {
    return this._isLiked;
  }

  setLiked(isLiked) {
    this._isLiked = isLiked;
    this._handleLikeIcon();
  }

  removeCard() {
    this._element.remove();
    this._element = null;
  }

  generateCard() {
    this._element = this._getTemplate();

    this._cardImage = this._element.querySelector(".card__image");
    this._cardTitle = this._element.querySelector(".card__title");
    this._likeButton = this._element.querySelector(".card__like-button");
    this._deleteButton = this._element.querySelector(".card__delete-button");

    this._cardImage.addEventListener("error", () => {
    this._cardImage.onerror = null;
    this._cardImage.src = "./images/placeholder.jpg";
    });

    this._cardImage.src = this._link;
    this._cardImage.alt = this._name;
    this._cardTitle.textContent = this._name;

    if (this._ownerId !== this._userId) {
      this._deleteButton.remove();
    }
    this._handleLikeIcon();
    this._setEventListeners();
    return this._element;
  }
}