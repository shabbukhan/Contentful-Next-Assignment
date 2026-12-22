
import Link from "next/link";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      

      <div className={styles.copyright}>
        <div className={`${styles.copyrightInner}`}>
          <p>
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
