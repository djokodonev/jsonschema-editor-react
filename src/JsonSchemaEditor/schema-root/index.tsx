import * as React from "react";
import { JSONSchema7 } from "../../JsonSchemaEditor.types";
import { getDefaultSchema, DataType, random } from "../utils";
import { Input, Select, Tooltip, Button, Checkbox, theme } from "antd";
import { PlusOutlined, EyeOutlined } from "@ant-design/icons";

export interface SchemaRootProps {
  schema: JSONSchema7;
  onSchemaChange?: (results: string) => void;
  isReadOnly: boolean;
  updateSchema: (updater: (schema: JSONSchema7) => JSONSchema7) => void;
  onPreview?: () => void;
}

export const SchemaRoot: React.FunctionComponent<SchemaRootProps> = (
  props: React.PropsWithChildren<SchemaRootProps>
) => {
  // KAN-7235: colours come from the host app's theme.
  const { token } = theme.useToken();
  const { schema, isReadOnly, updateSchema, onPreview } = props;

  const handleTitleChange = (value: string) => {
    updateSchema((prev) => ({
      ...prev,
      title: value,
    }));
  };

  const handleDescriptionChange = (value: string) => {
    updateSchema((prev) => ({
      ...prev,
      description: value,
    }));
  };

  const handleAddChild = () => {
    const fieldName = `field_${random()}`;
    updateSchema((prev) => ({
      ...prev,
      properties: {
        ...(prev.properties || {}),
        [fieldName]: getDefaultSchema(DataType.string),
      },
    }));
  };

  return (
    <div data-testid="jsonschema-editor">
      <div
        style={{
          backgroundColor: token.colorBgContainer,
          border: `1px solid ${token.colorBorder}`,
          borderRadius: "6px",
          padding: "12px",
          marginBottom: "12px",
          boxShadow: token.boxShadowTertiary,
        }}
      >
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <Input
            disabled
            placeholder="root"
            style={{ width: "120px", fontWeight: 600 }}
            size="small"
          />
          <Tooltip title="All Required">
            <Checkbox disabled={isReadOnly} />
          </Tooltip>
          <Select
            disabled
            value={schema.type || "object"}
            style={{ width: "120px" }}
            size="small"
          >
            <Select.Option value="object">object</Select.Option>
          </Select>
          <Input
            type="text"
            value={schema.title || ""}
            disabled={isReadOnly}
            placeholder="Add Title"
            size="small"
            onChange={(e) => handleTitleChange(e.target.value)}
            style={{ flex: 1 }}
          />
          <Input
            type="text"
            value={schema.description || ""}
            disabled={isReadOnly}
            placeholder="Add Description"
            size="small"
            onChange={(e) => handleDescriptionChange(e.target.value)}
            style={{ flex: 1 }}
          />
          {schema.type === "object" && (
            <Tooltip title="Add Property">
              <Button
                disabled={isReadOnly}
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleAddChild}
                size="small"
              />
            </Tooltip>
          )}
          {onPreview && (
            <Tooltip title="Preview Schema & Example JSON">
              <Button
                type="default"
                icon={<EyeOutlined />}
                onClick={onPreview}
                size="small"
              >
                Preview
              </Button>
            </Tooltip>
          )}
        </div>
      </div>
    </div>
  );
};
