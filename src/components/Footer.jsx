import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram, MessageCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "@/components/LogoMark";
import { NAV_LINKS, SERVICES, CONTACT } from "@/data/site";

const FooterMenu = ({ title, id, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div>
            <button
                type="button"
                aria-controls={id}
                aria-expanded={isOpen}
                data-testid={`footer-${id}-toggle`}
                onClick={() => setIsOpen((open) => !open)}
                className="flex w-full items-center justify-between text-left font-mono text-[11px] uppercase tracking-[0.3em] text-acc lg:hidden"
            >
                {title}
                <ChevronDown
                    size={15}
                    className={`transition-transform duration-300 ease-in-out ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                />
            </button>
            <h4 className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-acc lg:block">{title}</h4>
            <div
                id={id}
                className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} lg:grid-rows-[1fr]`}
            >
                <div className={`min-h-0 overflow-hidden transition-[visibility] duration-300 ${isOpen ? "visible" : "invisible delay-300"} lg:visible`}>
                    {children}
                </div>
            </div>
        </div>
    );
};

export const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer data-testid="footer" className="relative border-t hairline bg-elev/40">
            <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                    <LogoMark className="h-12 w-auto" />
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-mutd">
                        A creative studio in Chinchwad, Pune — turning bold ideas into cinematic videos, AI campaigns, brands and web experiences.
                    </p>
                    {(CONTACT.instagram || CONTACT.whatsapp || CONTACT.email || CONTACT.phoneRaw) && (
                        <div className="mt-6 flex gap-3">
                            {CONTACT.instagram && (
                                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" data-testid="footer-instagram-link" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border hairline text-mutd transition-all duration-300 hover:border-acc/50 hover:text-acc">
                                    <Instagram size={16} />
                                </a>
                            )}
                            {CONTACT.whatsapp && (
                                <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" data-testid="footer-whatsapp-link" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border hairline text-mutd transition-all duration-300 hover:border-acc/50 hover:text-acc">
                                    <MessageCircle size={16} />
                                </a>
                            )}
                            {CONTACT.email && (
                                <a href={`mailto:${CONTACT.email}`} data-testid="footer-email-link" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full border hairline text-mutd transition-all duration-300 hover:border-acc/50 hover:text-acc">
                                    <Mail size={16} />
                                </a>
                            )}
                            {CONTACT.phoneRaw && (
                                <a href={`tel:${CONTACT.phoneRaw}`} data-testid="footer-phone-link" aria-label="Phone" className="grid h-10 w-10 place-items-center rounded-full border hairline text-mutd transition-all duration-300 hover:border-acc/50 hover:text-acc">
                                    <Phone size={16} />
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <div className="lg:col-span-2">
                    <FooterMenu title="Pages" id="footer-pages">
                        <ul className="mt-5 space-y-3">
                            {NAV_LINKS.map((l) => (
                                <li key={l.id}>
                                    <Link to={l.to} data-testid={`footer-link-${l.id}`} className="text-sm text-body/70 transition-colors duration-300 hover:text-acc">
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </FooterMenu>
                </div>

                <div className="lg:col-span-3">
                    <FooterMenu title="Services" id="footer-services">
                        <ul className="mt-5 space-y-3">
                            {SERVICES.map((s) => (
                                <li key={s.id}>
                                    <Link to={`/contact?service=${encodeURIComponent(s.title)}`} data-testid={`footer-service-${s.id}`} className="text-sm text-body/70 transition-colors duration-300 hover:text-acc">
                                        {s.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </FooterMenu>
                </div>

                <div className="lg:col-span-3">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.3em] text-acc">Contact</h4>
                    <ul className="mt-5 space-y-4 text-sm">
                        {CONTACT.phoneRaw && (
                            <li>
                                <a href={`tel:${CONTACT.phoneRaw}`} data-testid="footer-contact-phone" className="flex items-center gap-3 text-body/70 transition-colors hover:text-acc">
                                    <Phone size={15} className="text-acc" /> {CONTACT.phoneDisplay || CONTACT.phoneRaw}
                                </a>
                            </li>
                        )}
                        {CONTACT.email && (
                            <li>
                                <a href={`mailto:${CONTACT.email}`} data-testid="footer-contact-email" className="flex items-center gap-3 break-all text-body/70 transition-colors hover:text-acc">
                                    <Mail size={15} className="shrink-0 text-acc" /> {CONTACT.email}
                                </a>
                            </li>
                        )}
                        <li className="flex items-center gap-3 text-body/70">
                            <MapPin size={15} className="text-acc" /> {CONTACT.location}
                        </li>
                        {CONTACT.instagram && (
                            <li>
                                <a href={CONTACT.instagram} target="_blank" rel="noreferrer" data-testid="footer-contact-instagram" className="flex items-center gap-3 break-all text-body/70 transition-colors hover:text-acc">
                                    <Instagram size={15} className="shrink-0 text-acc" /> {CONTACT.instagramHandle || "Instagram"}
                                </a>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            <div className="border-t hairline">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 sm:flex-row sm:px-8">
                    <p className="text-xs text-mutd" data-testid="footer-copyright">
                        © {year} SP Creative Studio · Chinchwad, Pune · 5555
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mutd/70">
                        Crafted with intention
                    </p>
                </div>
            </div>
        </footer>
    );
};
