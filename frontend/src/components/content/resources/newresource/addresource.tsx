import {
    Dialog,
    Field,
    Fieldset,
    Input,
    Kbd,
    Stack,
    Tabs,
    TagsInput, Textarea,
    Select,
    Portal, Span
} from "@chakra-ui/react"
import { withMask } from "use-mask-input"
import {LuPlus} from "react-icons/lu";


export const AddResource = () => {
    return (
        <Tabs.Root lazyMount unmountOnExit defaultValue="tab-1" fitted >
            <Dialog.Header bg={"brand.bgmuted"}>
                    <Tabs.List w={"full"}>
                        <Tabs.Trigger value="tab-1">Use Form</Tabs.Trigger>
                        <Tabs.Trigger value="tab-2">Write TOML</Tabs.Trigger>
                        <Tabs.Trigger value="tab-3">Upload File</Tabs.Trigger>
                    </Tabs.List>
            </Dialog.Header>
            <Dialog.Body
                colorPalette={"brand"}
                color={"brand.fg"}
                gap={"4"}
                maxH={"60dvh"}
                overflow={"auto"}
                bg={"brand.bgsubtle"}
            >
                <Tabs.Content value="tab-1">
                    <Fieldset.Root>
                        <Stack>
                            <Fieldset.Legend textStyle="md">New Resource</Fieldset.Legend>
                            <Fieldset.HelperText>
                                Use the form to define a new resource on your network.
                            </Fieldset.HelperText>
                        </Stack>

                        <Fieldset.Content>
                            <Stack gap="6">
                                {/* IDENTITY ---------------------------------------------------------- */}
                                <Fieldset.Root px="2">
                                    <Stack>
                                        <Fieldset.Legend>Identity</Fieldset.Legend>
                                        <Fieldset.HelperText>
                                            How do you identify this device?
                                        </Fieldset.HelperText>
                                    </Stack>

                                    <Fieldset.Content px="2">
                                        {/* name -> spec.identity.name (required) */}
                                        <Field.Root required>
                                            <Field.Label>
                                                Name
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="identity.name"
                                                placeholder="e.g. Primary Switch, Home Gateway..."
                                            />
                                            <Field.HelperText>
                                                Human-readable identifier for the device.
                                            </Field.HelperText>
                                            <Field.ErrorText>
                                                A name is required.
                                            </Field.ErrorText>
                                        </Field.Root>

                                        {/* slug is NOT user-entered; generate from name in submit handler */}
                                        {/* identity.id will be generated (UUID) server-side or in the client */}

                                        {/* hostname -> spec.identity.hostname */}
                                        <Field.Root>
                                            <Field.Label>
                                                Hostname
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="identity.hostname"
                                                placeholder="e.g. proxmox-node, desktop, HP-321..."
                                            />
                                            <Field.HelperText>
                                                The hostname for the device, if one is set.
                                            </Field.HelperText>
                                        </Field.Root>

                                        {/* fqdn -> spec.identity.fqdn */}
                                        <Field.Root>
                                            <Field.Label>
                                                FQDN
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="identity.fqdn"
                                                placeholder="e.g. proxmox.network.home, nas.lab.ceo..."
                                            />
                                            <Field.HelperText>
                                                The fully qualified domain name for the resource, if one is
                                                available.
                                            </Field.HelperText>
                                            <Field.ErrorText>
                                                The FQDN should include hostname, domain, and top-level domain
                                                (TLD).
                                            </Field.ErrorText>
                                        </Field.Root>

                                        {/* Primary IPv4 – we’ll map this to spec.addressing.endpoints[0] */}
                                        <Field.Root required>
                                            <Field.Label>
                                                Primary IPv4
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="addressing.primary_ipv4"
                                                placeholder="192.168.1.1"
                                                ref={withMask("999.999.9[99].9[99]")}
                                            />
                                            <Field.HelperText>
                                                The primary IPv4 address for the device on your network.
                                            </Field.HelperText>
                                            <Field.ErrorText>An IPv4 address is required.</Field.ErrorText>
                                        </Field.Root>
                                    </Fieldset.Content>
                                </Fieldset.Root>

                                {/* CLASSIFICATION ---------------------------------------------------- */}
                                <Fieldset.Root px="2">
                                    <Stack>
                                        <Fieldset.Legend>Classification</Fieldset.Legend>
                                        <Fieldset.HelperText>What is this device?</Fieldset.HelperText>
                                    </Stack>

                                    <Fieldset.Content px="2">
                                        {/* primary_kind -> spec.classification.primary_kind (required) */}
                                        <Field.Root required>
                                            <Field.Label>
                                                Primary Kind
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            {/* TODO: replace Input with a Select bound to kinds registry */}
                                            <Input
                                                name="classification.primary_kind"
                                                placeholder="e.g. switch, server, ap..."
                                            />
                                            <Field.HelperText>What kind of device is this?</Field.HelperText>
                                            <Field.ErrorText>A primary kind is required.</Field.ErrorText>
                                        </Field.Root>

                                        {/* labels -> spec.classification.labels (required, but free-form) */}
                                        <Field.Root required>
                                            <Field.Label>
                                                Tags
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <TagsInput.Root
                                                name="classification.labels"
                                                defaultValue={["Switch", "Core", "Lab"]}
                                            >
                                                <TagsInput.Control bg="none">
                                                    <TagsInput.Items />
                                                    <TagsInput.Input placeholder="Add tag..." />
                                                </TagsInput.Control>
                                            </TagsInput.Root>
                                            <Field.HelperText>
                                                Free-form tags/labels (e.g. <Span as="span">network</Span>,{" "}
                                                <Span as="span">core</Span>, <Span as="span">lab</Span>). Use{" "}
                                                <Kbd>Enter</Kbd> to add.
                                            </Field.HelperText>
                                        </Field.Root>

                                        {/* role -> spec.classification.role */}
                                        <Field.Root>
                                            <Field.Label>
                                                Role
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="classification.role"
                                                placeholder="e.g. core, access, db..."
                                            />
                                            <Field.HelperText>Logical role for the device.</Field.HelperText>
                                        </Field.Root>

                                        {/* type.vendor/model/platform/version -> spec.classification.type.* */}
                                        <Field.Root>
                                            <Field.Label>
                                                Vendor / Brand
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="classification.type.vendor"
                                                placeholder="e.g. Ubiquiti, TP-Link, Cisco..."
                                            />
                                            <Field.HelperText>
                                                Device brand, vendor, or manufacturer.
                                            </Field.HelperText>
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>
                                                Model
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="classification.type.model"
                                                placeholder="e.g. USW-Pro-48-PoE..."
                                            />
                                            <Field.HelperText>Device model.</Field.HelperText>
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>
                                                Platform
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input
                                                name="classification.type.platform"
                                                placeholder="e.g. unifi, proxmox, truenas"
                                            />
                                            <Field.HelperText>Logical platform or OS.</Field.HelperText>
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>
                                                Version
                                                <Field.RequiredIndicator />
                                            </Field.Label>
                                            <Input name="classification.type.version" />
                                            <Field.HelperText>
                                                Software / firmware / hardware version.
                                            </Field.HelperText>
                                        </Field.Root>
                                    </Fieldset.Content>
                                </Fieldset.Root>

                                {/* ADDRESSING (LOCATION + MGMT ENDPOINT) ----------------------------- */}
                                <Fieldset.Root px="2">
                                    <Stack>
                                        <Fieldset.Legend>Location &amp; Addressing</Fieldset.Legend>
                                        <Fieldset.HelperText>
                                            Where is this device and how do we reach it?
                                        </Fieldset.HelperText>
                                    </Stack>

                                    <Fieldset.Content px="2">
                                        {/* location -> spec.addressing.location.* */}
                                        <Field.Root>
                                            <Field.Label>Site</Field.Label>
                                            <Input name="addressing.location.site" placeholder="e.g. Home, Lab, DC1..." />
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>Room</Field.Label>
                                            <Input name="addressing.location.room" placeholder="e.g. Rack closet, Office..." />
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>Rack / Cabinet</Field.Label>
                                            <Input name="addressing.location.rack" placeholder="e.g. R1, Cabinet A..." />
                                        </Field.Root>

                                        <Field.Root>
                                            <Field.Label>Position</Field.Label>
                                            <Input name="addressing.location.position" placeholder="e.g. U20-U22" />
                                        </Field.Root>

                                        {/* First management endpoint -> spec.addressing.endpoints[0] */}
                                        <Field.Root>
                                            <Field.Label>Management Endpoint</Field.Label>
                                            <Input
                                                name="addressing.endpoints[0].address"
                                                placeholder="e.g. 192.168.20.10:22 or sw1.lab.home:443"
                                            />
                                            <Field.HelperText>
                                                Primary management endpoint address. We’ll store this as an endpoint
                                                in <code>spec.addressing.endpoints</code>.
                                            </Field.HelperText>
                                        </Field.Root>
                                    </Fieldset.Content>
                                </Fieldset.Root>

                                {/* METADATA ---------------------------------------------------------- */}
                                <Fieldset.Root px="2">
                                    <Stack>
                                        <Fieldset.Legend>Metadata</Fieldset.Legend>
                                        <Fieldset.HelperText>
                                            Optional environment classification and notes.
                                        </Fieldset.HelperText>
                                    </Stack>

                                    <Fieldset.Content px="2">
                                        {/* metadata.tags – separate from classification.labels if you want */}
                                        <Field.Root>
                                            <Field.Label>Metadata Tags</Field.Label>
                                            <TagsInput.Root name="metadata.tags">
                                                <TagsInput.Control bg="none">
                                                    <TagsInput.Items />
                                                    <TagsInput.Input placeholder="Add metadata tag..." />
                                                </TagsInput.Control>
                                            </TagsInput.Root>
                                            <Field.HelperText>
                                                Additional metadata tags (e.g. owner, project, cost-center).
                                            </Field.HelperText>
                                        </Field.Root>

                                        {/* metadata.notes */}
                                        <Field.Root>
                                            <Field.Label>Notes</Field.Label>
                                            <Textarea
                                                name="metadata.notes"
                                                placeholder="Any free-form notes about this resource."
                                            />
                                        </Field.Root>

                                        {/* metadata.source (manual / discovery / import) */}
                                        <Field.Root>
                                            <Field.Label>Source</Field.Label>
                                            <Input
                                                name="metadata.source"
                                                placeholder="e.g. manual, discovery, import"
                                                defaultValue="manual"
                                            />
                                        </Field.Root>
                                    </Fieldset.Content>
                                </Fieldset.Root>

                                {/* ownership + networking + relations can be separate future sections */}
                            </Stack>
                        </Fieldset.Content>
                    </Fieldset.Root>


                </Tabs.Content>
                <Tabs.Content value="tab-2">
                    Tab 2: Content
                </Tabs.Content>
                <Tabs.Content value="tab-3">
                    Tab 3: Content
                </Tabs.Content>
            </Dialog.Body>
        </Tabs.Root>
    )
}
