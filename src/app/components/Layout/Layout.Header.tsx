import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Home, LogOut, Settings, Users } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GetServerSidePropsContext } from "next";

interface HeaderProps {
  isCollapsed: boolean;
  fullUrl?: string;
}
export async function getServerSideProps(context: GetServerSidePropsContext) {
  const { req } = context;
  const host = req.headers.host; // e.g. example.com
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const fullUrl = `${protocol}://${host}${req.url}`;

  return {
    props: { fullUrl },
  };
}
const Header = ({ isCollapsed, fullUrl }: HeaderProps) => {
  const menuItems = [
    {
      label: "Dashboard",
      href: "/",
      icon: <Home className="h-5 w-5" />,
      children: undefined,
    },
    {
      label: "Users",
      href: "/users",
      icon: <Users className="h-5 w-5" />,
      children: undefined,
    },
    {
      label: "Settings",
      href: "/settings",
      icon: <Settings className="h-5 w-5" />,
      children: [
        {
          label: "General",
          href: "/settings/general",
          children: undefined,
        },
        {
          label: "General2",
          href: "/settings/general2",
          children: undefined,
        },
      ],
    },
  ];
  return (
    <div className="left-0 top-0 h-full fixed">
      <NavigationMenu.Root className="flex flex-col w-60 min-h-screen border-r p-4 bg-gray-100 dark:bg-gray-900">
        <NavigationMenu.List className="flex flex-col space-y-2">
          {/* {menuItems.map((item) =>
            item?.children ? (
              <SubMenu menuItems={item?.children} />
            ) : (
              <NavigationMenu.Item key={item.href}>
                <NavigationMenu.Link asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "block px-4 py-2 rounded-md text-sm font-medium text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            )
          )} */}
          <SubMenu menuItems={menuItems} />
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </div>
  );
};

interface SubMenuProps {
  menuItems: {
    label: string;
    href: string;
    icon?: React.ReactNode;
    children?: { label: string; href: string; icon?: React.ReactNode }[];
  }[];
}
const SubMenu = ({ menuItems }: SubMenuProps) => {
  return (
    <Accordion type="multiple" className="space-y-1">
      {menuItems.map((item, index) => {
        if (item?.children) {
          return <p key={"sss"}>{item.label}</p>;
        }

        return (
          <Link
            key={index}
            href={item.href!}
            className={cn(
              "block px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800",
              " " === item.href &&
                "bg-gray-300 dark:bg-gray-700 text-black dark:text-white"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </Accordion>
  );
};

export default Header;
