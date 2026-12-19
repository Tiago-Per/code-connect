import { useEffect } from 'react'

/** Names the current page in the browser tab, e.g. "Login | Code Connect". */
export function useDocumentTitle(page: string) {
  useEffect(() => {
    document.title = `${page} | Code Connect`
  }, [page])
}
