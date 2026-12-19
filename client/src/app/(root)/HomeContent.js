"use client";

import styled from "styled-components";
import Hero from "@/app/sections/Hero";
import Jobs from "@/app/sections/Jobs";
import Ready from "@/app/sections/Ready";
import Members from "@/app/sections/Members";
import Trending from "@/app/sections/Trending";
import SearchBox from "@/app/components/SearchBox";

export default function HomeContent({ jobs }) {
  return (
    <DisplayWrapper>
      <Hero />
      <SearchBox />
      <Jobs jobs={jobs} />
      <Trending />
      <Members />
      <Ready />
    </DisplayWrapper>
  );
}

const DisplayWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin: 0 0 4rem;
`;
