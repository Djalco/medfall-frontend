export interface MenuItem {
  name?: string;
  route?: string;
  icon?: string;
  subMenu?: SubMenuItem[];
}
export interface SubMenuItem {
  name?: string;
  route?: string;
  icon?: string;
}