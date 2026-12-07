function MyButton() {
  return(
    <button className="border self-start rounded">
      Click me!!
    </button>
  );
}

export default function Home() {
  return (
      <>
        <h1>My App</h1>
        <MyButton />
      </>
  );
}
