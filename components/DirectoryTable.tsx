"use client";

import { useMemo, useState } from "react";
import { PlatformName } from "@/components/PlatformName";
import { SiteLinks } from "@/components/SiteLinks";
import { directoryData, type Platform } from "@/lib/platforms";

type Scope = "all" | "ca" | "other";
type SortKey = "state" | "name" | "founded" | "city";

const ALL = directoryData.ca.concat(directoryData.other);

function year(platform: Platform) {
  const match = String(platform.founded).match(/(19|20)\d\d/);
  return match ? Number(match[0]) : 9999;
}

function compare(a: Platform, b: Platform, sortKey: SortKey, sortDir: number) {
  let result = 0;
  if (sortKey === "name") result = a.name.localeCompare(b.name);
  else if (sortKey === "founded") result = year(a) - year(b) || a.name.localeCompare(b.name);
  else if (sortKey === "city") result = a.city.localeCompare(b.city) || a.name.localeCompare(b.name);
  else {
    const sa = a.state === "CA" ? 0 : 1;
    const sb = b.state === "CA" ? 0 : 1;
    result =
      sa - sb ||
      a.state.localeCompare(b.state) ||
      a.city.localeCompare(b.city) ||
      a.name.localeCompare(b.name);
  }
  return result * sortDir;
}

export function DirectoryTable() {
  const [scope, setScope] = useState<Scope>("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("state");
  const [sortDir, setSortDir] = useState(1);
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL.filter((platform) => {
      if (scope === "ca" && platform.state !== "CA") return false;
      if (scope === "other" && platform.state === "CA") return false;
      if (stateFilter !== "all" && platform.state !== stateFilter) return false;
      if (!q) return true;
      const hay = [
        platform.name,
        platform.city,
        platform.state,
        directoryData.stateNames[platform.state] || "",
        platform.focus,
        ...platform.sites.map((site) => site[0]),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => compare(a, b, sortKey, sortDir));
  }, [query, scope, sortDir, sortKey, stateFilter]);

  function onStateChange(value: string) {
    setStateFilter(value);
    if (value === "CA") setScope("ca");
    else if (value !== "all") setScope("other");
    else setScope("all");
  }

  function onSortSelect(value: string) {
    setSortKey(value as SortKey);
    setSortDir(1);
  }

  function onHeaderSort(key: SortKey) {
    if (sortKey === key) setSortDir((dir) => -dir);
    else {
      setSortKey(key);
      setSortDir(1);
    }
  }

  function headerState(key: SortKey) {
    const active = key === sortKey || (key === "state" && sortKey === "city");
    return {
      active,
      arrow: active ? (sortDir === 1 ? " ↑" : " ↓") : "",
      ariaSort: (active ? (sortDir === 1 ? "ascending" : "descending") : "none") as
        | "ascending"
        | "descending"
        | "none",
    };
  }

  const nameHeader = headerState("name");
  const stateHeader = headerState("state");
  const foundedHeader = headerState("founded");
  const sortSelectValue = sortKey === "name" || sortKey === "founded" ? sortKey : "state";

  return (
    <>
      <div className="controls">
        <div className="seg" role="group" aria-label="Scope">
          <button type="button" aria-pressed={scope === "all"} onClick={() => setScope("all")}>
            All US <span className="count">36</span>
          </button>
          <button type="button" aria-pressed={scope === "ca"} onClick={() => setScope("ca")}>
            California <span className="count">26</span>
          </button>
          <button type="button" aria-pressed={scope === "other"} onClick={() => setScope("other")}>
            Other US states <span className="count">10</span>
          </button>
        </div>
        <label className="field">
          State
          <select id="stateFilter" value={stateFilter} onChange={(event) => onStateChange(event.target.value)}>
            <option value="all">All states</option>
            <option value="CA">California</option>
            <option value="NY">New York</option>
            <option value="NJ">New Jersey</option>
            <option value="MA">Massachusetts</option>
            <option value="TX">Texas</option>
            <option value="WA">Washington</option>
          </select>
        </label>
        <label className="field">
          Sort by
          <select id="sortBy" value={sortSelectValue} onChange={(event) => onSortSelect(event.target.value)}>
            <option value="state">State, then city</option>
            <option value="name">Platform name</option>
            <option value="founded">Founded year</option>
          </select>
        </label>
        <label className="field">
          Search
          <input
            type="search"
            id="search"
            placeholder="Name, city, website or focus"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="shown" id="shown" aria-live="polite">
        Showing {list.length} of {ALL.length} platforms.
      </p>
      <div className="tablewrap">
        <table id="masterTable">
          <thead>
            <tr>
              <th>#</th>
              <th
                className="sortable"
                tabIndex={0}
                aria-sort={nameHeader.ariaSort}
                onClick={() => onHeaderSort("name")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onHeaderSort("name");
                  }
                }}
              >
                Platform (sub-platforms)
                <span className="arrow">{nameHeader.arrow}</span>
              </th>
              <th>Website</th>
              <th
                className="sortable"
                tabIndex={0}
                aria-sort={stateHeader.ariaSort}
                onClick={() => onHeaderSort("state")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onHeaderSort("state");
                  }
                }}
              >
                HQ city &amp; state
                <span className="arrow">{stateHeader.arrow}</span>
              </th>
              <th
                className="sortable"
                tabIndex={0}
                aria-sort={foundedHeader.ariaSort}
                onClick={() => onHeaderSort("founded")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onHeaderSort("founded");
                  }
                }}
              >
                Founded
                <span className="arrow">{foundedHeader.arrow}</span>
              </th>
              <th>Core focus / model</th>
            </tr>
          </thead>
          <tbody id="masterBody">
            {list.map((platform, index) => (
              <tr key={platform.name}>
                <td data-label="#">{index + 1}</td>
                <td data-label="Platform (sub-platforms)"><PlatformName name={platform.name} /></td>
                <td data-label="Website">
                  <SiteLinks sites={platform.sites} />
                </td>
                <td data-label="HQ city & state">
                  {platform.city}, {platform.state}
                  {platform.state === "CA" ? " (California)" : ""}
                </td>
                <td data-label="Founded">{platform.founded}</td>
                <td data-label="Core focus / model">{platform.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="shown" id="empty" hidden={list.length > 0}>
        No platform matches these filters.
      </p>
    </>
  );
}
