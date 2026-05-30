type TreeData = {
  [s: string]: any;
  children?: TreeData[];
};

export interface TreeNode {
  [key: string]: any;
}

export interface SearchTreeOptions {
  nameKey?: string;
  childrenKey?: string;
  searchKeys?: string[];
  buildFullPath?: boolean;
}

export interface FuzzySearchTreeOptions {
  labelKey?: string;
  childrenKey?: string;
}

export { TreeData };
