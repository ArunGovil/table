<p align="center">
<h2 align="center"><a href="https://www.npmjs.com/package/flatgrid">flatgrid</a></h2>
</p>
<p align="center">
Nested relational data as a flat 2D grid.
</p>

---

## Installation

Using npm

```sh
npm i flatgrid
```

Using Yarn

```sh
yarn add flatgrid
```

## Usage

```ts
import { render } from "flatgrid";

const levels = [
  {
    columns: [
      { key: "project", header: "Project" },
      { key: "status", header: "Status" },
    ],
    childrenKey: "tasks",
  },
  {
    columns: [
      { key: "task", header: "Task" },
      { key: "done", header: "Done" },
    ],
  },
];

const data = [
  {
    project: "Project A",
    status: "Active",
    tasks: [
      { task: "Task 1", done: "Yes" },
      { task: "Task 2", done: "No" },
    ],
  },
];

const { headers, rows } = render(levels, data);
```

#### Result

```ts
// headers
[
  { key: "project", label: "Project" },
  { key: "status",  label: "Status"  },
  { key: "task",    label: "Task"    },
  { key: "done",    label: "Done"    },
]

// rows — only cells that need a <td> are emitted per row
[
  [
    { columnKey: "project", value: "Project A", rowspan: 2 },
    { columnKey: "status",  value: "Active",    rowspan: 2 },
    { columnKey: "task",    value: "Task 1",    rowspan: 1 },
    { columnKey: "done",    value: "Yes",       rowspan: 1 },
  ],
  [
    { columnKey: "task",    value: "Task 2",    rowspan: 1 },
    { columnKey: "done",    value: "No",        rowspan: 1 },
  ],
]
```

## API

### `render(levels, data)`

<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>levels</td>
    <td>Level[]</td>
    <td>Schema defining the hierarchy and column order</td>
  </tr>
  <tr>
    <td>data</td>
    <td>object[]</td>
    <td>Array of root-level data nodes</td>
  </tr>
</table>

### `Level`

<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>columns</td>
    <td>Column[]</td>
    <td>true</td>
    <td>Columns belonging to this level</td>
  </tr>
  <tr>
    <td>childrenKey</td>
    <td>string</td>
    <td>false</td>
    <td>Key on the data node that holds the next level's array. Omit on the last level.</td>
  </tr>
</table>

### `Column`

<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>key</td>
    <td>string</td>
    <td>Key to read the value from the data node</td>
  </tr>
  <tr>
    <td>header</td>
    <td>string</td>
    <td>Column header label</td>
  </tr>
</table>
