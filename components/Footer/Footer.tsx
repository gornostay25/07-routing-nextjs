import css from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={css.footer}>
      <p>© 2026 NoteHub. All rights reserved.</p>
      <div className={css.wrap}>
        <p>Developer: Volodymyr Palamar</p>
        <a href="mailto:me@gornostay25.dev">Contact us</a>
      </div>
    </footer>
  );
}
