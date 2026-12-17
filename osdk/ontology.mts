import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A logged batch of pleasure or sporting boats being built at the plant, tracking product category, hull length, quantity, and hull-defect rate.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productCategory: str(),
    hullLengthMm: int(),
    quantity: int(),
    hullDefectRate: dbl(),
    batchOpenedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objManufacturingLine = defineObject({
  apiName: "ManufacturingLine",
  displayName: "Manufacturing Line",
  pluralDisplayName: "Manufacturing Lines",
  description: "A production line within the plant (hull-molding, rigging, final-assembly, or water-test) with scheduling and maintenance state.",
  primaryKeyPropertyApiName: "lineId",
  titlePropertyApiName: "lineId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lineId: str(),
    lineName: str(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    capacityPerDay: int(),
    batchId: str(),
    testId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged safety issue related to a boat, production batch, or manufacturing line requiring operator attention.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    severity: str(),
    description: str(),
    flaggedAt: ts(),
    isResolved: bool(),
    lineId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShipmentOrder = defineObject({
  apiName: "ShipmentOrder",
  displayName: "Shipment Order",
  pluralDisplayName: "Shipment Orders",
  description: "An outbound shipment coordination record for finished pleasure or sporting boats leaving the plant.",
  primaryKeyPropertyApiName: "shipmentId",
  titlePropertyApiName: "shipmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shipmentId: str(),
    destinationRegion: str(),
    estimatedWeightKg: dbl(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterTestRecord = defineObject({
  apiName: "WaterTestRecord",
  displayName: "Water Test Record",
  pluralDisplayName: "Water Test Records",
  description: "A record of buoyancy and stability testing performed on a finished boat on water-test benches.",
  primaryKeyPropertyApiName: "testId",
  titlePropertyApiName: "testId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testId: str(),
    buoyancyScore: dbl(),
    stabilityScore: dbl(),
    testedAt: ts(),
    passed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorSession = defineObject({
  apiName: "OperatorSession",
  displayName: "Operator Session",
  pluralDisplayName: "Operator Sessions",
  description: "A session record for the qualified plant operator interacting with the BoatAdvisor governance actor.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    operatorId: str(),
    startedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchProducedOnLine = defineLink({
  apiName: "batchProducedOnLine",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "producedBatches",
      displayName: "producedBatches",
      pluralDisplayName: "producedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingLine,
    metadata: {
      apiName: "productionLines",
      displayName: "productionLines",
      pluralDisplayName: "productionLines",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkLineHasSafetyConcern = defineLink({
  apiName: "lineHasSafetyConcern",
  one: {
    object: objManufacturingLine,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "manufacturingLine",
      displayName: "manufacturingLine",
      pluralDisplayName: "manufacturingLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lineId",
});

export const linkBatchShippedViaOrder = defineLink({
  apiName: "batchShippedViaOrder",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipmentOrders",
      displayName: "shipmentOrders",
      pluralDisplayName: "shipmentOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipmentOrder,
    metadata: {
      apiName: "productionBatch",
      displayName: "productionBatch",
      pluralDisplayName: "productionBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBoatTestedOnLine = defineLink({
  apiName: "boatTestedOnLine",
  one: {
    object: objWaterTestRecord,
    metadata: {
      apiName: "waterTestRecords",
      displayName: "waterTestRecords",
      pluralDisplayName: "waterTestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManufacturingLine,
    metadata: {
      apiName: "manufacturingLine",
      displayName: "manufacturingLine",
      pluralDisplayName: "manufacturingLine",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "testId",
});

export const linkOperatorMonitorsBatch = defineLink({
  apiName: "operatorMonitorsBatch",
  one: {
    object: objOperatorSession,
    metadata: {
      apiName: "monitoredBatches",
      displayName: "monitoredBatches",
      pluralDisplayName: "monitoredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "operatorSession",
      displayName: "operatorSession",
      pluralDisplayName: "operatorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionOpenProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "open-production-batch",
  displayName: "Open Production Batch",
  description: "Opens a new production batch by recording product category, hull length, quantity, and initial hull-defect rate.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productCategory: reqStr(),
    hullLengthMm: reqInt(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Flags a new safety concern against a manufacturing line or batch with severity and description.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipmentOrder = defineCreateObjectAction({
  objectType: objShipmentOrder,
  apiName: "dispatch-shipment-order",
  displayName: "Dispatch Shipment Order",
  description: "Dispatches a shipment order by setting the dispatchedAt timestamp and marking it as in transit.",
  status: "active",
  parameterConfiguration: {
    shipmentId: reqStr(),
    destinationRegion: reqStr(),
    estimatedWeightKg: reqDbl(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWaterTestResult = defineCreateObjectAction({
  objectType: objWaterTestRecord,
  apiName: "record-water-test-result",
  displayName: "Record Water Test Result",
  description: "Records buoyancy and stability scores for a finished boat and marks pass/fail status.",
  status: "active",
  parameterConfiguration: {
    testId: reqStr(),
    buoyancyScore: reqDbl(),
    stabilityScore: reqDbl(),
    testedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartOperatorSession = defineCreateObjectAction({
  objectType: objOperatorSession,
  apiName: "start-operator-session",
  displayName: "Start Operator Session",
  description: "Initiates a new operator session for the qualified plant operator to interact with the governance actor.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    operatorId: reqStr(),
    startedAt: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks an existing safety concern as resolved after corrective action has been taken.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    severity: reqStr(),
    description: reqStr(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
