/// <reference types="react" />

// Provide a global JSX namespace so editors/tsserver find `JSX.Element`
declare global {
  namespace JSX {
    type Element = import('react').ReactElement;
    interface IntrinsicElements { [elemName: string]: any }
  }
}

// Allow importing the Vite React plugin without types
declare module '@vitejs/plugin-react' {
  const plugin: any;
  export default plugin;
}

export {}
