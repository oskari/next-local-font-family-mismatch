import { myCustomFont } from './fonts'
export default function Home() {
  return (
    <main>
      <h1 className={myCustomFont.className}>
        This text should use "My Custom Font"
      </h1>
      
      <h2>Debug Info:</h2>
      <pre>{JSON.stringify(myCustomFont, null, 2)}</pre>
      
      <p>
        <strong>Bug:</strong> Check the browser DevTools. The @font-face uses 
        "My Custom Font" but the className uses "myCustomFont" (no space).
      </p>
    </main>
  )
}