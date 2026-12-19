"use client";

import { useState } from "react";
import styled from "styled-components";
import { api } from "@/app/lib/api";
import { useApi } from "@/app/lib/useApi";
import { useToast } from "./Providers";
import {
  Button,
  Card,
  CardTitle,
  Empty,
  ErrorText,
  Input,
  PageTitle,
  Pagination,
  Pill,
  PillRow,
  SoftText,
  TextLink,
} from "./ui";

// A dashboard page that lists things from the API. `renderItem` receives the item
// and `act`, which sends a change, says it worked and loads the list again. `empty`
// is what <Empty> shows when there is nothing.
export const ListPage = ({
  title,
  action,
  path,
  filters,
  initialFilter = "",
  searchLabel,
  empty,
  renderItem,
}) => {
  const showToast = useToast();
  const [search, setSearch] = useState({
    q: "",
    status: initialFilter,
    page: 1,
  });
  const [isBusy, setIsBusy] = useState(false);
  const { data, error, reload } = useApi(
    `${path}?${new URLSearchParams(search)}`,
  );

  const act = async (method, actionPath, body, message) => {
    setIsBusy(true);
    try {
      await api(actionPath, { method, body });
      showToast(message);
      reload();
    } catch (problem) {
      showToast(problem.message);
    } finally {
      setIsBusy(false);
    }
  };

  // After the last item on a page is dealt with, that page no longer exists
  const isPastEnd = data && data.items.length === 0 && data.page > 1;

  return (
    <>
      <Top>
        <PageTitle>
          {typeof title === "function" ? title(data) : title}
        </PageTitle>
        {action}
      </Top>
      {filters && (
        <PillRow>
          {filters.map((filter) => (
            <Pill
              key={filter.value}
              aria-pressed={search.status === filter.value}
              onClick={() =>
                setSearch({ ...search, status: filter.value, page: 1 })
              }
            >
              {filter.label}
            </Pill>
          ))}
        </PillRow>
      )}
      {searchLabel && (
        <SearchForm
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            const q = new FormData(event.currentTarget).get("q").trim();
            setSearch({ ...search, q, page: 1 });
          }}
        >
          <Input
            name="q"
            type="search"
            maxLength={100}
            aria-label={searchLabel}
            placeholder={searchLabel}
          />
          <Button type="submit">Search</Button>
        </SearchForm>
      )}
      {error && <ErrorText>{error.message}</ErrorText>}
      {!data && !error && <SoftText>Loading...</SoftText>}
      {data && (
        <List disabled={isBusy}>
          {data.items.length === 0 && (
            <Empty
              {...(isPastEnd ? { title: "Nothing on this page" } : empty)}
            />
          )}
          {data.items.map((item) => (
            <Card key={item._id}>{renderItem(item, act)}</Card>
          ))}
        </List>
      )}
      {data && (
        <Pagination
          page={data.page}
          pages={Math.max(data.pages, isPastEnd ? data.page : 1)}
          onChange={(page) => setSearch({ ...search, page })}
        />
      )}
    </>
  );
};

// One thing in a list: what it is on the left, its status and buttons on the right
// `footer` runs along the bottom.
export const Item = ({
  title,
  lines = [],
  badge,
  actions,
  footer,
  children,
}) => (
  <>
    <ItemWrapper>
      <ItemMain>
        <CardTitle>{title}</CardTitle>
        {lines.filter(Boolean).map((line, index) => (
          <SoftText key={index}>{line}</SoftText>
        ))}
        {children}
      </ItemMain>
      <PillRow>
        {badge}
        {actions}
      </PillRow>
    </ItemWrapper>
    {footer && <ItemFooter>{footer}</ItemFooter>}
  </>
);

export const LongText = styled.p`
  margin-top: 10px;
  max-width: 70ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
`;

// Email addresses, phone numbers and files, side by side
export const Links = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 22px;
  margin-top: 8px;
`;

export const ResumeLink = ({ resume }) =>
  resume && (
    <TextLink as="a" href={`/api/resumes/${resume._id}`}>
      <i className="bi bi-file-earmark-pdf"></i> {resume.filename}
    </TextLink>
  );

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

const SearchForm = styled.form`
  display: flex;
  gap: 10px;
`;

const List = styled.fieldset`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ItemWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;

const ItemMain = styled.div`
  flex: 1 1 280px;
  min-width: 0;
`;

const ItemFooter = styled.div`
  margin-top: 18px;
`;
