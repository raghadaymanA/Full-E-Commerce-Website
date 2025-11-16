import React from "react";
import styles from "./Breadcrumb.module.css"; 

const Breadcrumb = ({ items }) => {
  return (
    <nav className={styles.breadcrumb} aria-label="breadcrumb">
      {items.map((item, index) => (
        <span key={index} className={styles.breadcrumbItem}>
          {index < items.length - 1 ? (
            <>
              <a href={item.href || "#"} className={styles.breadcrumbLink}>
                {item.label}
              </a>
              <span className={styles.breadcrumbSeparator}>/</span>
            </>
          ) : (
            <span className={styles.breadcrumbCurrent}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumb;
