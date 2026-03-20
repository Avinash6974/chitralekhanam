import React from "react";
import { NavLink } from "react-router-dom";
import Page from "../../components/Motion/Page";
import ui from "../../styles/ui.module.css";

export default function NotFound() {
  return (
    <Page title="Not found" subtitle="This page does not exist.">
      <NavLink to="/" className={`${ui.btn} ${ui.btnPrimary}`}>
        Go home
      </NavLink>
    </Page>
  );
}

