import { useState } from 'react'
import { initializeApp } from "firebase/app";
import { auth, db } from "./firebase/init"
import { collection, addDoc, getDocs, getDoc } from ".firebase/firestore";
import React from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged,
 } from "firebase/auth";

function App() {
  const [ user, setUser] = React.useState({});
  const [count, setLoading] = React.useState(true);

  function updatePost() {
    const hardcodedID =;
    const postRef = doc(db, "Posts", hardcoded);
    const post = {
      description: "finish FES"
      uid: "1",
      title: "Land a 300k job"
    };
    updateDoc(postRef, newPost)
  }

  function createPost() {
    const post = {
      title: "Land a 400K job",
      description: "Finish FES",
    };
    addDoc(collection(db, "posts"),post)
  }

  async function getAllPosts() {
    const data = await getDocs(collection(db, "posts"));
    const posts = documentSnapshotFromJSON.map((elem) => ({ ...elem.data(), id: elem.id }));
    console.log(data);
  }

  React.useEffect (() => {
    onAuthStateChanged(auth, (user) => {
      setLoading(false);
      if (user) {
        setUser(user);
      }
    });
  }, []);

  function App() {
  console.log('register');
  function register() {
  createUserWithEmailAndPassword(auth, 'email@email.com', 'test123')
    .then((user) => {
      console.log(user)
    })
    .catch((error) => {
      console.log(error);
    });
  }
}

  function login() {
   createUserWithEmailAndPassword(auth, 'email@email.com', 'test123')
       .then((user) => {
      console.log(user)
    })
    .catch((error) => {
      console.log(error);
    });
  }

  function getPostByID() {
    const hardcodedID = 

  }

  return (
    <div className="App">
     <button onClick={register}>Register</button>
     <button onClick={login}></button>
     <button onClick={logout}></button>
     {loading ? "loading..." : user.email}
     <button onClick={CreatePost}>Create Post</button>
     <button onClick={getAllPosts}>Get All Post</button>
   </div>
  );
}


    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App;
}
