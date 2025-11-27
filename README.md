<img width="1280" height="640" alt="quilt-banner" src="https://github.com/user-attachments/assets/001a6910-d412-4b69-adc7-e2dd9ef61a55" />

# QUILT
A platform to connect diverse homelab resources into a single unified control and visibility framework. The "Single Pane of Glass" for server racks made with things you find in enterprise dumpsters on decom day.

# INTRODUCTION 📢

The project started when I grew fed up with wrangling the 1999-esque management interface for the $15 Netgear GS728TP V1H1 I picked up from Goodwill. I mean, look at it: 
<img width="1303" height="530" alt="Netgear_GS728TP_V1H1" src="https://github.com/user-attachments/assets/01bff569-c9b1-409f-a8db-d5b987df19ed" />
This is a switch that was released in the early 20-teens. This interface was bad by 2010 standards.

So I loaded up Stylus and Tampermonkey, rolled up my sleeves (literally, because after wrangling the switch into my rack and doing some cable management, I was very sweaty), and went to work deciphering 20 year old nested-table-based jQuery. And it was working, sort of. By the end of the first night, I had removed the 15+ layer deep nested tables, moved everything to a more modern convention with DIVs, injected WebAwesome for modern components, and had basic navigation mostly working.

And then I realized that by the time I built hooks and parsers for every existing function, deconstructed and rebuilt all of the individual non-templated screens, and got it all working, I could have built something better from scratch that did all of this but for EVERY device in my stack, not just this one ancient switch. So... Quilt, a single Unifi-inspired fabric/pane of glass platform to unify garbage which shouldn't still be running but somehow still is.

## SYNOPSIS 📖
**What can I do with this?** Control every resource on your homelab, home server, home nas, home datacenter, etc. network from things so old they don't understand HTTP to the latest consumer hotness from Ubiquiti, all in a modular, extendable way that allows anyone to quickly spin up a connector and share it with the community.

## UNIQUE VALUE PROPOSITION 💶
**Why should I run this and not the other tools that already exist?** Good question! Because ...

> [!IMPORTANT]
>* ... most existing tools focus on observability and reporting. [Zabbix](https://www.zabbix.com/) and [LibreNMS](https://www.librenms.org/) give you data and dashboards, but that doesn't help when trying to configure a management VLAN
>* ... even when control is offered, it's either overly simplistic like [Fing](https://www.fing.com/), or built around having a full enterprise IT automation stack, like [Netbox](https://netboxlabs.com/)
>* ... even if you wanted to run a full enterprise network automation stack with Terraform and Netbox and Ansible and whatever the new thing might be, they _STILL_ wouldn't support the kind of old hardware that regularly shows up in homelabs. When your compute is a Skylake-era micro-PC, enterprise tools tend to not be great
>* ... Quilt is being built from the ground up to be entirely easily extendable and customizeable. No one person could possibly configure a master list of every device, resource, kind, capability, connection, etc. that's running out there in someone's basement. Instead, the goal is to define some common reference objects and types, and then let users build on that to define the resources they need.
>* ... Quilt is, and will always be, MIT-licensed FOSS, and wil always attempt to keep up with best practices for security, accessibility, and functionality. There will never be a paywall or feature gap for critical services like SSO.
>* ... it's free. Duh.

## COMPARISON 🏁
TBD

## DEFAULT SETTINGS 🗃️
| Parameter | Value | Description |
| --- | --- | --- |
| `TBD` | tbd | tbd |

## ENVIRONMENT 📝
| Parameter | Value | Default |
| --- | --- | --- |
| `tbd` | tbd | tbd |

## SOURCE 💾
* [stunt-and-gimmicks-alex/quilt](https://github.com/stunt-and-gimmicks-alex/quilt)

## GENERAL TIPS 📌
> [!TIP]
>* TBD

## CAUTION ⚠️
> [!CAUTION]
>* TBD

## ACKNOWLEDGEMENTS 🍻
Cheers to...
> [!CAUTION]
>* [11notes](https://github.com/11notes), for the excellent README.md template and for the obsessive Reddit posts on security and optimization that helped guide me on my homelab journey
>* [r/HomeLab](https://www.reddit.com/r/homelab/), for a great community
>* ChatGPT, which (with enough wrangling) let me focus on the big pieces while it dealt with turning JSON into forms and tables, saving me hours of work

*created 27.11.2025, 12:34:56 (UTC-5)*
