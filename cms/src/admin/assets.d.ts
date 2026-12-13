// vite turns imported svg files into urls
declare module '*.svg' {
  const url: string;
  export default url;
}
