import type {
  SubSolutionsFragmentFragment,
  SubSolutionsWysiwygFragmentFragment,
} from "@/lib/graphql/generated/graphql";

export interface SubSolutionsProps {
  data: SubSolutionsFragmentFragment;
}

export interface SubSolutionsWysiwygProps {
  data: SubSolutionsWysiwygFragmentFragment;
}
