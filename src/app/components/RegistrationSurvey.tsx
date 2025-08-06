"use client";
import React from "react";
import { SurveyForm } from "survey-form-package";

const registrationSurvey = {
  rootNode: {
    type: "section",
    name: "User Registration",
    uuid: "registration-root",
    items: [
      {
        type: "set",
        name: "Personal Information",
        uuid: "personal-info",
        items: [
          {
            type: "textfield",
            fieldName: "firstName",
            label: "First Name",
            required: true,
            placeholder: "Enter your first name"
          },
          {
            type: "textfield",
            fieldName: "lastName",
            label: "Last Name",
            required: true,
            placeholder: "Enter your last name"
          },
          {
            type: "textfield",
            fieldName: "email",
            label: "Email Address",
            required: true,
            validation: "email",
            placeholder: "Enter your email"
          },
          {
            type: "datepicker",
            fieldName: "birthdate",
            label: "Date of Birth",
            required: true
          }
        ]
      },
      {
        type: "set",
        name: "Account Setup",
        uuid: "account-setup",
        items: [
          {
            type: "textfield",
            fieldName: "username",
            label: "Username",
            required: true,
            placeholder: "Choose a username"
          },
          {
            type: "textfield",
            fieldName: "password",
            label: "Password",
            // type: "password",
            required: true,
            placeholder: "Enter a secure password"
          },
          {
            type: "checkbox",
            fieldName: "interests",
            label: "Select your interests",
            options: [
              { id: "tech", label: "Technology", value: "technology" },
              { id: "sports", label: "Sports", value: "sports" },
              { id: "music", label: "Music", value: "music" },
              { id: "travel", label: "Travel", value: "travel" }
            ]
          }
        ]
      }
    ]
  }
};

export default function RegistrationSurvey() {
  return (
    <SurveyForm
      survey={registrationSurvey}
      theme="modern"
      layout="stepper"
      progressBar={{
        type: "numbers",
        showStepTitles: true,
        position: "top"
      }}
      onSubmit={(data) => {
        console.log("Registration data:", data);
        // Handle registration
      }}
    />
  );
}
