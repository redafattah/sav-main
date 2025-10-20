"use client";

import { cn } from "@/lib/utils";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { MoveRight } from "lucide-react";

export function LoginForm({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col w-md gap-6", className)} {...props}>
      <Card className="shadow-none border-none">
        <CardHeader className="mb-10">
          <CardTitle className="text-3xl">Bienvenue.</CardTitle>
          <CardDescription className="text-lg">
          Connectez-vous à votre espace client crédit pour suivre vos demandes et vos prêts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form autoComplete="off">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="cnie">N° d'affaire</FieldLabel>
                <Input
                  id="cnie"
                  name="cnie"
                  type="text"
                  placeholder="Entrez votre N° d'affaire"
                  autoComplete="off"
                  required
                />
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Mot de passe</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-muted-foreground text-sm underline-offset-4 hover:underline"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Entrez votre Mot de passe"
                  autoComplete="new-password"
                  
                  required
                />
              </Field>

              <Field>
                <Link href={"/dashboard"} className="w-full flex items-center justify-center gap-2 py-4 shadow-md mb-4 hover:scale-95 transition ease bg-blue-500 rounded text-blue-100 font-bold text-center">
                  Se connecter
                  <MoveRight/>
                </Link>
       
                <FieldDescription className="text-center mt-2">
                  Pas encore de compte ? <Link className="text-blue-500 font-bold" href="#">S’inscrire</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
