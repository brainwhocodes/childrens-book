const fs = require('fs');
const path = require('path');

const projectRoot = path.join(__dirname, '..');
const axesPath = path.join(projectRoot, 'scripts', 'daisyui-axes.generated.json');
const rawAxes = fs.existsSync(axesPath)
  ? fs.readFileSync(axesPath, 'utf8').replace(/^\uFEFF/, '')
  : '[]';

let componentAxes = [];
try {
  componentAxes = JSON.parse(rawAxes);
} catch {
  componentAxes = [];
}

const sectionsByName = Object.fromEntries(
  (componentAxes || []).map((entry) => [String(entry.name).toLowerCase(), entry])
);

const docAliasForComponent = {
  tabs: 'tab'
};

const allowedAxisLabels = new Set([
  'component',
  'part',
  'style',
  'color',
  'size',
  'modifier',
  'placement',
  'behavior',
  'direction',
  'variant',
  'state',
  'type',
  'position'
]);

const axisDisplay = {
  component: 'Component',
  part: 'Part',
  style: 'Style',
  color: 'Color',
  size: 'Size',
  modifier: 'Modifier',
  placement: 'Placement',
  behavior: 'Behavior',
  direction: 'Direction',
  variant: 'Variant',
  state: 'State',
  type: 'Type',
  position: 'Position'
};

const componentGroupMap = {
  'avatar-group': 'Data display',
  'floating-label': 'Form controls',
  'list-row': 'Data display',
  tooltip: 'Utility',
  accordion: 'Layout',
  alert: 'Feedback',
  avatar: 'Data display',
  badge: 'Data display',
  breadcrumbs: 'Navigation',
  button: 'Actions',
  calendar: 'Utility',
  card: 'Data containers',
  carousel: 'Data containers',
  chat: 'Data display',
  checkbox: 'Form controls',
  collapse: 'Layout',
  countdown: 'Utility',
  diff: 'Utility',
  divider: 'Layout',
  dock: 'Navigation',
  drawer: 'Overlays',
  dropdown: 'Navigation',
  fab: 'Actions',
  fieldset: 'Form controls',
  'file-input': 'Form controls',
  filter: 'Utility',
  footer: 'Data containers',
  hero: 'Data containers',
  'hover-3d': 'Effects',
  'hover-gallery': 'Effects',
  indicator: 'Utility',
  input: 'Form controls',
  join: 'Data containers',
  kbd: 'Utility',
  label: 'Form controls',
  link: 'Navigation',
  list: 'Data display',
  loading: 'Feedback',
  mask: 'Utility',
  menu: 'Navigation',
  'mockup-browser': 'Mockups',
  'mockup-code': 'Mockups',
  'mockup-phone': 'Mockups',
  'mockup-window': 'Mockups',
  modal: 'Overlays',
  navbar: 'Navigation',
  pagination: 'Navigation',
  progress: 'Feedback',
  'radial-progress': 'Feedback',
  radio: 'Form controls',
  range: 'Form controls',
  rating: 'Form controls',
  select: 'Form controls',
  skeleton: 'Feedback',
  stack: 'Layout',
  stat: 'Data display',
  status: 'Feedback',
  steps: 'Data display',
  swap: 'Actions',
  tab: 'Navigation',
  table: 'Data display',
  'text-rotate': 'Utility',
  textarea: 'Form controls',
  'theme-controller': 'Utility',
  timeline: 'Data display',
  toast: 'Feedback',
  toggle: 'Form controls',
  validator: 'Form controls'
};

const collectionGroupMap = {
  AccordionGroup: 'Data display',
  AppShell: 'Shell',
  BeforeAfterImage: 'Data display',
  ButtonGroup: 'Actions',
  ChatMessage: 'Data display',
  ChatThread: 'Data display',
  ConfirmDialog: 'Overlays',
  DataTable: 'Data display',
  DefinitionList: 'Data display',
  DropdownMenu: 'Navigation',
  EmptyState: 'Feedback',
  FilterBar: 'Form controls',
  FormField: 'Form controls',
  HelpTooltip: 'Utility',
  IconButton: 'Actions',
  ImageCarousel: 'Data containers',
  InlineFormRow: 'Form controls',
  InputGroup: 'Form controls',
  MenuWithSubmenus: 'Navigation',
  NavMenu: 'Navigation',
  PageHeader: 'Shell',
  PresenceBadge: 'Data display',
  ProductCard: 'Data display',
  ProfileDropdown: 'Navigation',
  SearchBox: 'Form controls',
  SelectField: 'Form controls',
  SettingsList: 'Data display',
  SidebarLayout: 'Shell',
  SidebarMenu: 'Navigation',
  SpeedDial: 'Actions',
  StatsCard: 'Data display',
  StatsGrid: 'Data display',
  TabsPanel: 'Navigation',
  TextareaField: 'Form controls',
  Toaster: 'Feedback',
  Toolbar: 'Shell',
  ValidationMessage: 'Form controls'
};

const sectionDefaults = {
  Components: 'Uncategorized',
  Collections: 'Compositions'
};

function toKebab(value) {
  if (!value) return '';
  return value
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/[_\s]+/g, '-')
    .toLowerCase();
}

function toPascal(value) {
  return String(value)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((part) => `${part[0].toUpperCase()}${part.slice(1)}`)
    .join('') || 'Story';
}

function sanitizeValue(value) {
  return String(value).trim();
}

function isClassToken(token) {
  const trimmed = sanitizeValue(token);
  if (!trimmed) return false;
  if (trimmed.includes(':')) return false;
  if (trimmed.includes('/')) return false;
  return /^[a-z0-9-]+$/.test(trimmed);
}

function toStoryName(axisLabel, token) {
  const displayAxis = axisDisplay[axisLabel] || toPascal(axisLabel);
  const tokenLabel = token
    .split('-')
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(' ');
  return `${displayAxis}: ${tokenLabel}`;
}

function makeExportName(axisLabel, token, usedKeys) {
  let base = `${toPascal(axisLabel)}${toPascal(token)}`;
  let unique = base;
  let counter = 1;

  while (usedKeys.has(unique)) {
    counter += 1;
    unique = `${base}${counter}`;
  }

  usedKeys.add(unique);
  return unique;
}

function getAxisEntries(name) {
  const localSlug = toKebab(name);
  const docsSlug = docAliasForComponent[localSlug] || localSlug;
  return sectionsByName[docsSlug] || null;
}

function getGroupForStory(section, name) {
  if (section === 'Components') {
    const axisSection = getAxisEntries(name);
    const slug = axisSection ? String(axisSection.name).toLowerCase() : toKebab(name);
    return componentGroupMap[slug] || componentGroupMap[toKebab(name)] || sectionDefaults.Components;
  }

  if (section === 'Collections') {
    return (
      collectionGroupMap[name] ||
      collectionGroupMap[toKebab(name)] ||
      sectionDefaults.Collections
    );
  }

  return section;
}

function getVariationRows(componentName) {
  const axisSection = getAxisEntries(componentName);
  if (!axisSection || !Array.isArray(axisSection.axes)) {
    return { stories: [], hasClassAxis: false };
  }

  const used = new Set();
  const rows = [];
  const combinedTokens = [];
  const seenTokens = new Set();

  for (const axis of axisSection.axes) {
    if (!axis || !axis.axis) {
      continue;
    }

    const axisLabel = String(axis.axis).toLowerCase().trim();
    if (!allowedAxisLabels.has(axisLabel)) {
      continue;
    }

    if (!Array.isArray(axis.values)) {
      continue;
    }

    const values = [...new Set(axis.values.map((value) => sanitizeValue(value)))]
      .filter(isClassToken)
      .filter((value) => {
        if (axisLabel === 'component') {
          return false;
        }
        if (axisLabel === 'part') {
          return false;
        }
        if (!value) {
          return false;
        }
        if (seenTokens.has(value)) {
          return false;
        }
        return true;
      });

    if (values.length === 0) {
      continue;
    }

    const firstValue = values[0];
    combinedTokens.push(firstValue);

    for (const value of values) {
      seenTokens.add(value);
      rows.push({
        name: toStoryName(axisLabel, value),
        exportName: makeExportName(axisLabel, value, used),
        token: value
      });
    }
  }

  const uniqueCombinedTokens = [...new Set(combinedTokens)].slice(0, 6);
  const hasClassAxis = rows.length > 0;

  if (uniqueCombinedTokens.length > 1) {
    rows.push({
      name: 'Combined Showcase',
      exportName: makeExportName('combined', 'showcase', used),
      token: uniqueCombinedTokens.join(' ')
    });
  }

  return { stories: rows, hasClassAxis };
}

function renderStoryRows(name) {
  const { stories } = getVariationRows(name);

  if (!stories.length) {
    return '';
  }

  const rows = stories
    .map(
      ({ name: storyName, exportName, token }) => `
export const ${exportName}: StoryObj = {
  name: '${storyName}',
  render,
  args: {
    ...(defaults as Record<string, unknown>),
    class: mergeClass( defaults, '${token}' )
  }
};`
    )
    .join('\n');

  return rows;
}

function buildStory(section, relativeDir, name) {
  const storiesDir = path.join(projectRoot, relativeDir, 'stories');
  if (!fs.existsSync(storiesDir)) {
    fs.mkdirSync(storiesDir, { recursive: true });
  }

  const storyPath = path.join(storiesDir, `${name}.stories.ts`);
  const storiesRows = renderStoryRows(name);
  const group = getGroupForStory(section, name);
  const title = `${section === 'Components' ? 'DaisyUI/Components' : 'DaisyUI/Collections'}/${group}/${name}`;
  const storyId = `${section.toLowerCase()}-${name.toLowerCase()}`;

const content = `import type { Meta, StoryObj } from '@storybook/svelte';
import { componentDefaults, createSlotSnippet, namedSlots } from '../../stories/fixtures';
import ${name} from '../${name}.svelte';

const componentDefaultsForStory = componentDefaults['${name}'] ?? {};
const namedSlot = namedSlots['${name}'];
const shouldApplySlot = typeof namedSlot === 'string' && namedSlot.trim().length > 0;
const hasChildrenDefault = Object.prototype.hasOwnProperty.call(componentDefaultsForStory, 'children');

const defaults = {
  ...componentDefaultsForStory,
  ...(shouldApplySlot && !hasChildrenDefault ? { children: createSlotSnippet(namedSlot) } : {})
};

const render = (args: Record<string, unknown>) => ({
  Component: ${name},
  props: args
});

const mergeClass = (args: Record<string, unknown>, variationClass: string) => {
  const baseClass = typeof args.class === 'string' ? args.class : '';
  const merged = [baseClass, variationClass].filter(Boolean).join(' ');
  const unique = merged
    .split(/\\s+/)
    .filter((value, index, self) => value && self.indexOf(value) === index)
    .join(' ');
  return unique || undefined;
};

export default {
  title: '${title}',
  id: '${storyId}',
  component: ${name},
  tags: ['autodocs'],
  args: defaults
} as Meta<typeof ${name}>;

export const Default: StoryObj = {
  name: 'Default',
  render,
  args: {
    ...(defaults as Record<string, unknown>)
  }
};

export const Playground: StoryObj = {
  name: 'Playground',
  render,
  args: {
    ...(defaults as Record<string, unknown>)
  }
};
${storiesRows}
`;

  fs.writeFileSync(storyPath, content, 'utf8');
}

function generateStories(section, relativeDir) {
  const absoluteDir = path.join(projectRoot, relativeDir);
  const files = fs
    .readdirSync(absoluteDir)
    .filter((file) => file.endsWith('.svelte'))
    .sort((a, b) => a.localeCompare(b));

  for (const file of files) {
    const name = path.basename(file, '.svelte');
    buildStory(section, relativeDir, name);
  }

  return files.length;
}

const componentsCount = generateStories('Components', 'src/lib/components');
const collectionsCount = generateStories('Collections', 'src/lib/collections');
console.log(`Regenerated story files for ${componentsCount} components and ${collectionsCount} collections.`);
