import GraphView from "~/app/_graph/graph-view"

import styles from "./page.css"

export default function Page() {
  return (
    <div className={styles.page}>
      <GraphView />
    </div>
  )
}
