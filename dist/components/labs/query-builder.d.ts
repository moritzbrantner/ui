import * as React from 'react';

type QueryBuilderFieldType = "text" | "number" | "date" | "boolean" | "select" | "multi-select";
type QueryBuilderFieldOption = {
    label: string;
    value: string | number | boolean;
};
type QueryBuilderField = {
    id: string;
    label: string;
    type: QueryBuilderFieldType;
    operators?: string[];
    options?: QueryBuilderFieldOption[];
};
type QueryBuilderRuleData = {
    id: string;
    fieldId: string;
    operator: string;
    value: unknown;
};
type QueryBuilderGroupData = {
    id: string;
    combinator: "and" | "or";
    rules: Array<QueryBuilderRuleData | QueryBuilderGroupData>;
};
type QueryBuilderExpression = QueryBuilderGroupData;
type QueryBuilderIdFactory = (kind: "group" | "rule") => string;
type QueryBuilderProps = Omit<React.ComponentProps<"div">, "onChange"> & {
    fields: QueryBuilderField[];
    expression?: QueryBuilderExpression;
    defaultExpression?: QueryBuilderExpression;
    onExpressionChange?: (expression: QueryBuilderExpression) => void;
    maxDepth?: number;
    readOnly?: boolean;
    validationMessages?: Record<string, React.ReactNode>;
    idFactory?: QueryBuilderIdFactory;
    operatorLabels?: Partial<Record<string, React.ReactNode>>;
    emptyMessage?: React.ReactNode;
};
type QueryBuilderGroupProps = React.ComponentProps<"div"> & {
    group: QueryBuilderGroupData;
    fields: QueryBuilderField[];
    depth?: number;
    maxDepth?: number;
    readOnly?: boolean;
    root?: boolean;
    validationMessages?: Record<string, React.ReactNode>;
    idFactory?: QueryBuilderIdFactory;
    operatorLabels?: Partial<Record<string, React.ReactNode>>;
    emptyMessage?: React.ReactNode;
    onGroupChange?: (group: QueryBuilderGroupData) => void;
    onRemove?: () => void;
};
type QueryBuilderRuleProps = React.ComponentProps<"div"> & {
    rule: QueryBuilderRuleData;
    fields: QueryBuilderField[];
    readOnly?: boolean;
    validationMessage?: React.ReactNode;
    operatorLabels?: Partial<Record<string, React.ReactNode>>;
    onRuleChange?: (rule: QueryBuilderRuleData) => void;
    onRemove?: () => void;
};
declare function QueryBuilder({ fields, expression, defaultExpression, onExpressionChange, maxDepth, readOnly, validationMessages, idFactory, operatorLabels, emptyMessage, className, ...props }: QueryBuilderProps): React.JSX.Element;
declare function QueryBuilderGroup({ group, fields, depth, maxDepth, readOnly, root, validationMessages, idFactory, operatorLabels, emptyMessage, onGroupChange, onRemove, className, ...props }: QueryBuilderGroupProps): React.JSX.Element;
declare function QueryBuilderRule({ rule, fields, readOnly, validationMessage, operatorLabels, onRuleChange, onRemove, className, ...props }: QueryBuilderRuleProps): React.JSX.Element;
declare function evaluateQueryBuilderExpression(expression: QueryBuilderExpression, row: Record<string, unknown>, fields?: QueryBuilderField[]): boolean;
declare function serializeQueryBuilderExpression(expression: QueryBuilderExpression): string;
declare function getQueryBuilderOperators(field: QueryBuilderField): string[];
declare function createQueryBuilderGroup(fields: QueryBuilderField[], idFactory?: QueryBuilderIdFactory): QueryBuilderGroupData;
declare function createQueryBuilderRule(fields: QueryBuilderField[], idFactory?: QueryBuilderIdFactory): QueryBuilderRuleData;

export { QueryBuilder, type QueryBuilderExpression, type QueryBuilderField, type QueryBuilderFieldOption, type QueryBuilderFieldType, QueryBuilderGroup, type QueryBuilderGroupData, type QueryBuilderGroupProps, type QueryBuilderIdFactory, type QueryBuilderProps, QueryBuilderRule, type QueryBuilderRuleData, type QueryBuilderRuleProps, createQueryBuilderGroup, createQueryBuilderRule, evaluateQueryBuilderExpression, getQueryBuilderOperators, serializeQueryBuilderExpression };
