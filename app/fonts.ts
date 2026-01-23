import localFont from 'next/font/local'

// This demonstrates the bug: custom font-family with a space
export const myCustomFont = localFont({
  src: './my-font.woff2',
  declarations: [
    { prop: 'font-family', value: 'My Custom Font' }
  ],
})