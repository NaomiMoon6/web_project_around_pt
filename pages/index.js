import { Card } from "../components/Card.js";
import { FormValidator } from "../components/FormValidator.js";
import { Section } from "../components/Section.js";
import { UserInfo } from "../components/UserInfo.js";
import { PopupWithImage } from "../components/PopupWithImage.js";
import { PopupWithForm } from "../components/PopupWithForm.js";
import { PopupWithConfirmation } from "../components/PopupWithConfirmation.js";
import { Api } from "../components/Api.js";

const openEditModalButton = document.querySelector(".profile__edit-button");
const openNewModalButton = document.querySelector(".profile__add-button");
const openAvatarModalButton = document.querySelector(".profile__avatar-edit");
const editForm = document.querySelector("#edit-profile-form");
const newForm = document.querySelector("#new-card-form");
const avatarForm = document.querySelector("#avatar-form");
const nameInput = editForm.querySelector(".popup__input_type_name");
const descriptionInput = editForm.querySelector(".popup__input_type_description");

const validationConfig = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const api = new Api({
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1",
  headers: {
    authorization: "6184d088-2179-47f8-a07a-9353b3e405b8",
    "Content-Type": "application/json",
  },
});

let userId;
let cardSection;

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descSelector: ".profile__description",
  imgSelector: ".profile__image",
});

// POPUPS
const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

const confirmationPopup = new PopupWithConfirmation("#delete-popup");
confirmationPopup.setEventListeners();

const editPopup = new PopupWithForm("#edit-popup", (inputValues) => {
  editPopup.renderLoading(true);
  api
    .setUserInfo({ name: inputValues.name, about: inputValues.description })
    .then((userData) => {
      userInfo.setUserInfo({
        name: userData.name,
        desc: userData.about,
        img: userData.avatar,
      });
      editPopup.close();
    })
    .catch((err) => console.log(err))
    .finally(() => editPopup.renderLoading(false));
});
editPopup.setEventListeners();

const editAvatarPopup = new PopupWithForm("#edit-avatar-popup", (values) => {
  editAvatarPopup.renderLoading(true);
  api
    .setUserAvatar({ avatar: values.avatar })
    .then((userData) => {
      userInfo.setImg(userData.avatar);
      editAvatarPopup.close();
    })
    .catch((err) => console.log(err))
    .finally(() => editAvatarPopup.renderLoading(false));
});
editAvatarPopup.setEventListeners();

const newCardPopup = new PopupWithForm("#new-card-popup", (inputValues) => {
  newCardPopup.renderLoading(true);
  api
    .addCard({ name: inputValues["place-name"], link: inputValues.link })
    .then((createdCard) => {
      cardSection.addItem(createCard(createdCard));
      newCardPopup.close();
    })
    .catch((err) => console.error("Erro ao adicionar cartão:", err))
    .finally(() => newCardPopup.renderLoading(false));
});
newCardPopup.setEventListeners();

// VALIDATION
const editFormValidator = new FormValidator(validationConfig, editForm);
editFormValidator.enableValidation();

const newFormValidator = new FormValidator(validationConfig, newForm);
newFormValidator.enableValidation();

const avatarFormValidator = new FormValidator(validationConfig, avatarForm);
avatarFormValidator.enableValidation();

// OPEN BUTTONS
openEditModalButton.addEventListener("click", () => {
  const { name, desc } = userInfo.getUserInfo();
  nameInput.value = name;
  descriptionInput.value = desc;
  editFormValidator.resetValidation();
  editPopup.open();
});

openNewModalButton.addEventListener("click", () => {
  newFormValidator.resetValidation();
  newCardPopup.open();
});

openAvatarModalButton.addEventListener("click", () => {
  avatarFormValidator.resetValidation();
  editAvatarPopup.open();
});

// CARDS
function handleLikeClick(card) {
  api
    .likeToggle(card.getId(), !card.getLiked())
    .then((updatedCard) => {
      card.setLiked(updatedCard.isLiked);
    })
    .catch((err) => console.log(err));
}

function handleDeleteClick(card) {
  confirmationPopup.handleSubmit(() => {
    confirmationPopup.renderLoading(true, "Excluindo...");
    api
      .removeCard(card.getId())
      .then(() => {
        card.removeCard();
        confirmationPopup.close();
      })
      .catch((err) => console.log(err))
      .finally(() => confirmationPopup.renderLoading(false));
  });
  confirmationPopup.open();
}

function createCard(item) {
  const card = new Card(
    item,
    "#card-template",
    userId,
    (name, link) => imagePopup.open(name, link),
    handleLikeClick,
    handleDeleteClick
  );
  return card.generateCard();
}

// INITIAL LOAD: user first, then cards
api
  .getAllData()
  .then(([userData, cards]) => {
    userId = userData._id;

    userInfo.setUserInfo({
      name: userData.name,
      desc: userData.about,
      img: userData.avatar,
    });

    cardSection = new Section(
      {
        items: cards,
        renderer: (item) => {
          cardSection.addItem(createCard(item));
        },
      },
      ".cards__list"
    );
    cardSection.renderItems();
  })
  .catch((err) => console.error("Erro ao carregar dados:", err));