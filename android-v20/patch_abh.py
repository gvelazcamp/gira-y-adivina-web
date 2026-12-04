"""Build against the pinned ABH source with two explicit, auditable hooks.
No reflection, no change to production or browser verification. Experimental only.
The upstream source and Apache license are retained in the generated project."""
from pathlib import Path
import shutil,re,sys
root=Path("android-v20-build")
up=Path(sys.argv[1])
dest=root/"patched-abh"
shutil.copytree(up/"androidbrowserhelper",dest,ignore=shutil.ignore_patterns("build",".gradle","androidTest","test"))
shutil.copyfile(up/"LICENSE",dest/"LICENSE")
(root/"gradle").mkdir(exist_ok=True)
shutil.copyfile(up/"gradle/libs.versions.toml",root/"gradle/libs.versions.toml")
java=dest/"src/main/java/com/google/androidbrowserhelper/trusted"
def insert_before_end(p,code):
 s=p.read_text()
 i=s.rfind("}")
 assert i>=0
 p.write_text(s[:i]+code+"\n"+s[i:])
p=java/"TwaLauncher.java"
assert "private CustomTabsSession mSession;" in p.read_text()
insert_before_end(p, """
    // GYA experimental hook; does not change upstream session creation.
    @androidx.annotation.Nullable
    public CustomTabsSession gyaSession() { return mSession; }
""")
p=java/"LauncherActivity.java"
s=p.read_text()
s,n=re.subn(r"(mBrowserWasLaunched\s*=\s*true;\s*)finish\(\);",r"\1if (gyaFinishAfterLaunch()) finish();",s)
assert n==1, "Expected exact upstream launch-completion hook"
p.write_text(s)
insert_before_end(p, """
    // GYA experimental hooks. All other subclasses keep upstream behavior.
    protected boolean gyaFinishAfterLaunch() { return true; }
    @androidx.annotation.Nullable
    protected androidx.browser.customtabs.CustomTabsSession gyaSession() {
        return mTwaLauncher == null ? null : mTwaLauncher.gyaSession();
    }
""")
p=dest/"build.gradle"
s=p.read_text()
assert "id 'com.android.library'" in s
s=s.replace("id 'com.android.library'","id 'com.android.library' version '8.9.1'")
s=s.replace("id 'maven-publish'","")
# Publishing is irrelevant for a local source module.
s=s.split("\npublishing {",1)[0]
p.write_text(s)
p=root/"settings.gradle"
p.write_text(p.read_text()+"\ninclude ':patched-abh'\n")
p=root/"app/build.gradle"
s=p.read_text()
s=s.replace("implementation 'com.google.androidbrowserhelper:androidbrowserhelper:2.7.4'","implementation project(':patched-abh')")
s += """
configurations.configureEach {
 resolutionStrategy.dependencySubstitution {
  substitute module('com.google.androidbrowserhelper:androidbrowserhelper') using project(':patched-abh')
 }
}
"""
p.write_text(s)
p=root/"app/src/main/java/io/github/gvelazcamp/twa/LauncherActivity.java"
s=p.read_text()
s=s.replace("import java.lang.reflect.Field;","").replace("import com.google.androidbrowserhelper.trusted.TwaLauncher;","")
start=s.index(" // DEBUG-only experiment pinned")
end=s.index(" private void reset()",start)
s=s[:start]+""" // Keep the launcher alive only for the debug native bridge.
 @Override protected boolean gyaFinishAfterLaunch(){return !allowed();}
 private CustomTabsSession readSession(){return gyaSession();}
"""+s[end:]
# On returning from a native ad, the browser may still be open. Avoid destroying
# the session from the upstream onRestart until the user actually leaves the TWA.
# The bridge remains experimental; no release tasks permitted.
p.write_text(s)
print("Patched exact ABH source; reflection removed; release remains blocked")
