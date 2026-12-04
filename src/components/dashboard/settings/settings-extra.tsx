import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { SettingsExtraProps } from "@/types/settings.type";

export function SettingsExtra({ section }: SettingsExtraProps) {
  if (section === "personal")
    return (
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-semibold">Avatar</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your profile image across the workspace.
          </p>
        </div>
        <Separator />
        <div className="flex items-center gap-4">
          <Avatar className="size-14">
            <AvatarFallback>AR</AvatarFallback>
          </Avatar>
          <div>
            <Button variant="outline" disabled>
              Change avatar
            </Button>
            <p className="mt-1 text-xs text-muted-foreground">
              Image uploads are planned.
            </p>
          </div>
        </div>
      </section>
    );
  if (section === "team")
    return (
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Team members</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                People with access to this workspace. Invitations and role
                changes are planned.
              </p>
            </div>
            <Button variant="outline" disabled>
              Invite member
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between gap-4 py-2">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>AR</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">Ayesha Rahman</p>
                <p className="text-sm text-muted-foreground">
                  ayesha@dhakathread.com
                </p>
              </div>
            </div>
            <Badge variant="secondary">Owner</Badge>
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold">Roles & permissions</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Planned access levels for your team.
            </p>
          </div>
          <Separator />
          <div className="overflow-x-auto">
            <table className="w-full min-w-96 text-left text-sm">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="py-3 font-medium">Role</th>
                  <th className="py-3 font-medium">Access</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Owner", "Full workspace and billing control"],
                  ["Admin", "Manage people and workspace settings"],
                  ["Member", "Work with data and recommendations"],
                  ["Viewer", "View workspace information"],
                ].map(([role, access]) => (
                  <tr key={role} className="border-t border-border">
                    <th className="py-3 font-medium">{role}</th>
                    <td className="py-3 text-muted-foreground">{access}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  if (section === "billing")
    return (
      <div className="flex flex-col gap-8">
        <section className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold">Current plan</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Subscription and billing are planned. Values below are
              illustrative.
            </p>
          </div>
          <Separator />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-medium">
                Growth <Badge variant="secondary">Illustrative</Badge>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Monthly subscription · BDT 4,900 / month
              </p>
            </div>
            <Button variant="outline" disabled>
              Manage subscription
            </Button>
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Workspace usage</h2>
          <Separator />
          <p className="text-sm text-muted-foreground">
            Team members: 1 of 5 · AI usage: 24 of 100 requests
          </p>
          <p className="text-xs text-muted-foreground">
            Illustrative usage; no requests or charges are tracked.
          </p>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Billing history & upgrades</h2>
          <Separator />
          <p className="text-sm text-muted-foreground">
            Billing history and upgrade options will be available when
            subscriptions launch.
          </p>
          <Button className="w-fit" variant="outline" disabled>
            Explore plans
          </Button>
        </section>
      </div>
    );
  return null;
}
