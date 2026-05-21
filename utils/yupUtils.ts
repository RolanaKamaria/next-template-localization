import * as yup from "yup";

// Utility function for padding numbers (Local helper for this file)
const padLeft = (number: number, base: number = 10, chr: string = "0"): string => {
  const len = String(base).length - String(number).length + 1;
  return len > 0 ? new Array(len).join(chr) + number : String(number);
};

// Convert input to Local Time string "MM/DD/YYYY HH:mm:ss"
export function toUTC(short: boolean, originalValue: string | Date): string {
  const d = new Date(originalValue);
  if (isNaN(d.getTime())) return ""; // Handle invalid date

  if (short) {
    return (
      padLeft(d.getMonth() + 1) + "/" +
      padLeft(d.getDate()) + "/" +
      d.getFullYear()
    );
  }

  return (
    padLeft(d.getMonth() + 1) +
    "/" +
    padLeft(d.getDate()) +
    "/" +
    d.getFullYear() +
    " " +
    padLeft(d.getHours()) +
    ":" +
    padLeft(d.getMinutes()) +
    ":" +
    padLeft(d.getSeconds())
  );
}

// Convert input to UTC Time string "MM/DD/YYYY HH:mm:ss"
export function showUTC(short: boolean = false, originalValue: string | Date): string {
  const d = new Date(originalValue);
  if (isNaN(d.getTime())) return ""; // Handle invalid date

  if (short) {
    // Short format: MM/DD/YYYY
    return (
      padLeft(d.getUTCMonth() + 1) +
      "/" +
      padLeft(d.getUTCDate()) +
      "/" +
      d.getUTCFullYear()
    );
  }

  // Full format: MM/DD/YYYY HH:mm:ss
  return (
    padLeft(d.getUTCMonth() + 1) +
    "/" +
    padLeft(d.getUTCDate()) +
    "/" +
    d.getUTCFullYear() +
    " " +
    padLeft(d.getUTCHours()) +
    ":" +
    padLeft(d.getUTCMinutes()) +
    ":" +
    padLeft(d.getUTCSeconds())
  );
}

// Yup Transform: Convert empty string to Null
export function emptyStringToNull(this: any, value: any, originalValue: any): number | null {
  if (typeof originalValue === "string" && originalValue.trim() === "") {
    return null;
  }
  return value !== null && value !== undefined ? Number(value) : null;
}

// Yup Transform: Convert empty string to Zero
export function emptyStringToZero(this: any, value: any, originalValue: any): number {
  if (typeof originalValue === "string" && originalValue.trim() === "") {
    return 0;
  }
  return value !== null && value !== undefined ? Number(value) : 0;
}

// --- Schema Builder ---

export interface ValidationRule {
  type: string;
  params: any[];
}

export interface FieldConfig {
  name: string;
  validationType: string;
  validations?: ValidationRule[];
}

export function createYupSchema(schema: any, config: FieldConfig) {
  const { name, validationType, validations = [] } = config;
  
  // Access the yup method dynamically. 
  // We use 'any' for the dynamic access on 'yup' to avoid complex type mapping for a helper function.
  if (!(yup as any)[validationType]) {
    return schema;
  }
  
  let validator = (yup as any)[validationType]();

  validations.forEach((validation) => {
    const { params, type } = validation;
    
    if (!validator[type]) {
      return;
    }
    
    // Handle special case for 'array.of' which takes a function
    if (type === "of" && typeof params[0] === "function") {
      validator = validator[type](params[0](yup));
      return;
    }

    validator = validator[type](...params);
  });
  
  schema[name] = validator;
  return schema;
}