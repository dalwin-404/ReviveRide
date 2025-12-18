# Common Components

Reusable components for consistent UI across the application.

## Components

### PageHeader
Standardized page header with title, description, and action buttons.

```jsx
import { PageHeader } from '../components/common';

<PageHeader
  title="Page Title"
  description="Page description"
  actions={<Button>Action</Button>}
/>
```

### SearchBar
Search input with icon and optional Enter key handler.

```jsx
import { SearchBar } from '../components/common';

<SearchBar
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Search..."
  onSearch={(value) => console.log(value)}
/>
```

### FilterBar & FilterSelect
Filter container with consistent styling.

```jsx
import { FilterBar, FilterSelect } from '../components/common';

<FilterBar>
  <SearchBar value={search} onChange={setSearch} />
  <FilterSelect
    value={filter}
    onChange={setFilter}
    options={[
      { value: 'all', label: 'All' },
      { value: 'active', label: 'Active' },
    ]}
  />
</FilterBar>
```

### StatsGrid
Grid of stat cards with consistent layout.

```jsx
import { StatsGrid } from '../components/common';

<StatsGrid
  stats={[
    {
      key: 'total',
      label: 'Total',
      value: 100,
      icon: Users,
      iconColor: 'text-primary-600',
    },
  ]}
  columns={4}
/>
```

### DataTable
Reusable table component with empty states.

```jsx
import { DataTable } from '../components/common';

<DataTable
  title="Users"
  count={filteredUsers.length}
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
  ]}
  data={filteredUsers}
  renderRow={(user) => (
    <>
      <td>{user.name}</td>
      <td>{user.email}</td>
    </>
  )}
  emptyMessage="No users found"
/>
```

### EmptyState
Consistent empty state display.

```jsx
import { EmptyState } from '../components/common';

<EmptyState
  message="No data found"
  description="Try adjusting your filters"
  icon={Inbox}
  action={<Button>Add Item</Button>}
/>
```

### ActionButtons
Consistent action button groups.

```jsx
import { ActionButtons } from '../components/common';

<ActionButtons
  actions={[
    {
      key: 'edit',
      icon: Edit,
      onClick: () => handleEdit(),
      title: 'Edit',
    },
    {
      key: 'delete',
      icon: Trash2,
      onClick: () => handleDelete(),
      variant: 'danger',
      title: 'Delete',
    },
  ]}
/>
```

## Best Practices

1. **Consistent Spacing**: Use `space-y-6` for page-level spacing, `space-y-4` for sections
2. **Responsive Design**: All components are mobile-first
3. **Accessibility**: Include ARIA labels and semantic HTML
4. **Performance**: Use `useMemo` for expensive computations
5. **Type Safety**: Use JSDoc comments for prop documentation

## Usage Example

```jsx
import {
  PageHeader,
  SearchBar,
  FilterBar,
  FilterSelect,
  StatsGrid,
  DataTable,
  ActionButtons,
} from '../components/common';

const MyPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="My Page"
          description="Page description"
        />
        
        <StatsGrid stats={stats} columns={4} />
        
        <FilterBar>
          <SearchBar value={search} onChange={setSearch} />
          <FilterSelect value={filter} onChange={setFilter} options={options} />
        </FilterBar>
        
        <DataTable
          title="Items"
          columns={columns}
          data={data}
          renderRow={renderRow}
        />
      </div>
    </DashboardLayout>
  );
};
```

