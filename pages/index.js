import { Card } from "../components/Card.js";
import { FormValidator } from "../components/FormValidator.js";
import { Section } from "../components/Section.js";
import { UserInfo } from "../components/UserInfo.js";
import { PopupWithImage } from "../components/PopupWithImage.js";
import { PopupWithForm } from "../components/PopupWithForm.js";
import { initialCards, validationConfig } from "../components/constants.js";

const openEditModalButton = document.querySelector(".profile__edit-button");
const openNewModalButton = document.querySelector(".profile__add-button");
const editForm = document.querySelector("#edit-profile-form");
const newForm = document.querySelector("#new-card-form");
const nameInput = editForm.querySelector(".popup__input_type_name");
const descriptionInput = editForm.querySelector(".popup__input_type_description");

const imagePopup = new PopupWithImage("#image-popup");
imagePopup.setEventListeners();

function createCard(item) {
  const card = new Card(item, "#card-template", (name, link) => {
    imagePopup.open(name, link);
  });

  return card.generateCard();
}

const cardSection = new Section(
  {
    items: initialCards,
    renderer: (item) => {
      cardSection.addItem(createCard(item));
    },
  },
  ".cards__list"
);
cardSection.renderItems();

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

const editPopup = new PopupWithForm("#edit-popup", (inputValues) => {
  userInfo.setUserInfo({
    name: inputValues.name,
    job: inputValues.description,
  });
  editPopup.close();
});
editPopup.setEventListeners();

const newCardPopup = new PopupWithForm("#new-card-popup", (inputValues) => {
  cardSection.addItem(
    createCard({
      name: inputValues["place-name"],
      link: inputValues.link,
    })
  );
  newCardPopup.close();
});
newCardPopup.setEventListeners();

const editFormValidator = new FormValidator(validationConfig, editForm);
editFormValidator.enableValidation();

const newFormValidator = new FormValidator(validationConfig, newForm);
newFormValidator.enableValidation();

openEditModalButton.addEventListener("click", () => {
  const { name, job } = userInfo.getUserInfo();

  nameInput.value = name;
  descriptionInput.value = job;
  editFormValidator.resetValidation();
  editPopup.open();
});

openNewModalButton.addEventListener("click", () => {
  newFormValidator.resetValidation();
  newCardPopup.open();
});