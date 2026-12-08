'use client'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import SectionTitle from './SectionTitle'
import { MailIcon, PhoneIcon, MapPinIcon, SendIcon, socials } from './Icons'

const inputClass =
    "w-full rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-violet-400/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-violet-500/15"

const Contact = ({ t, lang }) => {
    const [form, setForm] = useState({ name: "", phone: "", message: "" });
    const [sending, setSending] = useState(false);

    const toastOptions = {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: true,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        theme: "dark",
    };

    const errorText = (code) => t.errors[code] || t.errors.generic;

    const sendMessage = async (e) => {
        e.preventDefault();
        if (sending) return;
        setSending(true);
        try {
            const res = await fetch("/api/sendMessage", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, lang }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
                toast.error(errorText(data.error), toastOptions);
                return;
            }
            setForm({ name: "", phone: "", message: "" });
            toast.success(t.success, toastOptions);
        } catch (error) {
            console.error(error);
            toast.error(errorText(), toastOptions);
        } finally {
            setSending(false);
        }
    };

    const info = [
        { Icon: MailIcon, label: t.email, value: "mehriddinsaidovl8@gmail.com", href: "mailto:mehriddinsaidovl8@gmail.com" },
        { Icon: PhoneIcon, label: t.phone, value: "+992 949-33-22-11", href: "tel:+992949332211" },
        { Icon: MapPinIcon, label: t.location, value: t.locationValue },
    ];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionTitle index={3} title={t.title} intro={t.intro} />

            <div className="grid gap-8 lg:grid-cols-5">
                <div data-reveal="left" className="spotlight card rounded-3xl p-8 lg:col-span-2">
                    <h3 className="text-2xl font-bold text-white mb-8">{t.infoTitle}</h3>

                    <div className="space-y-6">
                        {info.map(({ Icon, label, value, href }) => {
                            const Tag = href ? 'a' : 'div';
                            return (
                                <Tag key={label} {...(href ? { href } : {})} className="group flex items-center gap-4">
                                    <div className="grid place-items-center h-12 w-12 shrink-0 rounded-2xl bg-white/5 border border-white/10 text-violet-300 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-fuchsia-500 group-hover:text-white group-hover:border-transparent">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm text-zinc-500">{label}</p>
                                        <p className="text-zinc-200 font-medium break-all group-hover:text-white transition-colors">{value}</p>
                                    </div>
                                </Tag>
                            );
                        })}
                    </div>

                    <div className="mt-10 pt-8 border-t border-white/10">
                        <h4 className="text-sm text-zinc-500 mb-4">{t.social}</h4>
                        <div className="flex gap-3">
                            {socials.map(({ href, label, Icon }) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                                    className="grid place-items-center h-12 w-12 rounded-2xl bg-white/5 border border-white/10 text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:text-white hover:bg-gradient-to-br hover:from-indigo-500 hover:to-fuchsia-500 hover:border-transparent hover:shadow-lg hover:shadow-violet-500/30">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <form data-reveal="right" style={{ '--delay': '150ms' }} onSubmit={sendMessage}
                    className="spotlight card rounded-3xl p-8 lg:col-span-3">
                    <h3 className="text-2xl font-bold text-white mb-8">{t.formTitle}</h3>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">{t.name}</label>
                            <input type="text" id="name" maxLength={100} required
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                className={inputClass}
                                placeholder={t.namePlaceholder} />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-zinc-300 mb-2">{t.phone}</label>
                            <input type="tel" id="phone" inputMode="tel" autoComplete="tel" maxLength={20} required
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className={inputClass}
                                placeholder={t.phonePlaceholder} />
                        </div>
                    </div>

                    <div className="mt-6">
                        <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">{t.message}</label>
                        <textarea id="message" rows="6" maxLength={3000} required
                            value={form.message}
                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                            className={`${inputClass} resize-none`}
                            placeholder={t.messagePlaceholder}></textarea>
                    </div>

                    <button type="submit" disabled={sending}
                        className="group btn-primary mt-8 w-full inline-flex items-center justify-center gap-2 text-white py-4 rounded-xl font-semibold disabled:opacity-60 disabled:cursor-not-allowed">
                        {sending ? (
                            <>
                                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true" />
                                {t.sending}
                            </>
                        ) : (
                            <>
                                {t.send}
                                <SendIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </>
                        )}
                    </button>
                </form>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Contact
